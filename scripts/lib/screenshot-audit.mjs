import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";

async function loadPlaywright() {
  try { return await import("playwright"); } catch {}
  for (const candidate of [
    path.join(process.cwd(), "node_modules/playwright/index.js"),
    path.join(os.homedir(), "node_modules/playwright/index.js"),
  ]) {
    if (fs.existsSync(candidate)) return await import(pathToFileURL(candidate).href);
  }
  throw new Error("Playwright is required for screenshot inspection. Install it in the project or user node_modules directory.");
}

function hamming(a, b) {
  if (!a || !b || a.length !== b.length) return Infinity;
  let distance = 0;
  for (let index = 0; index < a.length; index += 1) if (a[index] !== b[index]) distance += 1;
  return distance;
}

async function inspectImage(page, filePath) {
  await page.goto(pathToFileURL(filePath).href);
  await page.waitForLoadState("load");
  return page.evaluate(() => {
    const image = document.querySelector("img");
    if (!image?.naturalWidth || !image?.naturalHeight) throw new Error("Image did not load");
    const scale = Math.min(1, 512 / Math.max(image.naturalWidth, image.naturalHeight));
    const width = Math.max(1, Math.round(image.naturalWidth * scale));
    const height = Math.max(1, Math.round(image.naturalHeight * scale));
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext("2d", { willReadFrequently: true });
    context.drawImage(image, 0, 0, width, height);
    const pixels = context.getImageData(0, 0, width, height).data;
    const luminance = new Float32Array(width * height);
    const histogram = new Uint32Array(16);
    let sum = 0;
    let sumSquares = 0;
    let saturatedRed = 0;
    let transparent = 0;
    let extreme = 0;
    for (let offset = 0, pixel = 0; offset < pixels.length; offset += 4, pixel += 1) {
      const [r, g, b, a] = [pixels[offset], pixels[offset + 1], pixels[offset + 2], pixels[offset + 3]];
      const y = 0.2126 * r + 0.7152 * g + 0.0722 * b;
      luminance[pixel] = y;
      sum += y;
      sumSquares += y * y;
      histogram[Math.min(15, Math.floor(y / 16))] += 1;
      if (r > 180 && g < 120 && b < 120 && r - Math.max(g, b) > 65) saturatedRed += 1;
      if (a < 250) transparent += 1;
      if (y < 10 || y > 245) extreme += 1;
    }
    const count = width * height;
    const mean = sum / count;
    const variance = Math.max(0, sumSquares / count - mean * mean);
    let entropy = 0;
    for (const bin of histogram) {
      if (!bin) continue;
      const probability = bin / count;
      entropy -= probability * Math.log2(probability);
    }
    let gradientCount = 0;
    let edgeGradientCount = 0;
    let edgeSamples = 0;
    for (let y = 0; y < height; y += 1) {
      for (let x = 0; x < width; x += 1) {
        const index = y * width + x;
        const delta = Math.max(
          x + 1 < width ? Math.abs(luminance[index] - luminance[index + 1]) : 0,
          y + 1 < height ? Math.abs(luminance[index] - luminance[index + width]) : 0,
        );
        if (delta > 18) gradientCount += 1;
        if (x < 3 || y < 3 || x >= width - 3 || y >= height - 3) {
          edgeSamples += 1;
          if (delta > 18) edgeGradientCount += 1;
        }
      }
    }
    const hashCanvas = document.createElement("canvas");
    hashCanvas.width = 8;
    hashCanvas.height = 8;
    const hashContext = hashCanvas.getContext("2d", { willReadFrequently: true });
    hashContext.drawImage(image, 0, 0, 8, 8);
    const hashPixels = hashContext.getImageData(0, 0, 8, 8).data;
    const hashLuminance = [];
    for (let index = 0; index < hashPixels.length; index += 4) hashLuminance.push(0.2126 * hashPixels[index] + 0.7152 * hashPixels[index + 1] + 0.0722 * hashPixels[index + 2]);
    const hashMean = hashLuminance.reduce((total, item) => total + item, 0) / hashLuminance.length;
    return {
      width: image.naturalWidth,
      height: image.naturalHeight,
      sampleWidth: width,
      sampleHeight: height,
      luminanceVariance: Number(variance.toFixed(2)),
      entropy: Number(entropy.toFixed(3)),
      detailRatio: Number((gradientCount / count).toFixed(4)),
      edgeActivity: Number((edgeGradientCount / Math.max(1, edgeSamples)).toFixed(4)),
      saturatedRedRatio: Number((saturatedRed / count).toFixed(4)),
      extremePixelRatio: Number((extreme / count).toFixed(4)),
      transparentRatio: Number((transparent / count).toFixed(4)),
      perceptualHash: hashLuminance.map((item) => item >= hashMean ? "1" : "0").join(""),
    };
  });
}

function issue(severity, code, message, extra = {}) {
  return { severity, code, message, ...extra };
}

function addMetricFlags(record, context = {}) {
  const metrics = record.metrics;
  if (!metrics) return;
  if (metrics.entropy < 0.55 && metrics.detailRatio < 0.004) record.issues.push(issue("must-fix", "LOW_INFORMATION_IMAGE", "Image is almost uniform and is unlikely to contain readable product evidence."));
  else if (metrics.entropy < 1.05 && metrics.detailRatio < 0.012) record.issues.push(issue("review", "SPARSE_IMAGE", "Image has unusually little visual information; confirm that the useful evidence is not dominated by blank or redacted space."));
  if (metrics.edgeActivity > 0.23) record.issues.push(issue("review", "ACTIVE_CROP_EDGE", "High visual activity touches the image edge; inspect for clipped text, icons, controls, or containers."));
  if (metrics.saturatedRedRatio > 0.012 && ["removed", "restated"].includes(context.annotationTreatment)) {
    record.issues.push(issue("review", "POSSIBLE_ANNOTATION_RESIDUE", "Saturated red pixels remain after annotations were declared removed/restated; inspect for arrows or researcher markup."));
  }
}

export async function auditScreenshots(project, plan) {
  const { chromium } = await loadPlaywright();
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1024, height: 768 } });
  const records = [];
  const byPath = new Map();

  async function inspect(filePath, meta = {}) {
    const absolute = path.resolve(filePath);
    const cacheKey = `${absolute}|${meta.annotationTreatment ?? ""}`;
    if (byPath.has(cacheKey)) return byPath.get(cacheKey);
    const record = { path: absolute, kind: meta.kind ?? "image", sourceId: meta.sourceId ?? null, cardId: meta.cardId ?? null, metrics: null, issues: [] };
    if (!fs.existsSync(absolute)) {
      record.issues.push(issue("must-fix", "IMAGE_MISSING", "Referenced image does not exist."));
    } else {
      try {
        record.metrics = await inspectImage(page, absolute);
        addMetricFlags(record, meta);
      } catch (error) {
        record.issues.push(issue("must-fix", "IMAGE_UNREADABLE", error.message));
      }
    }
    records.push(record);
    byPath.set(cacheKey, record);
    return record;
  }

  const inventoryById = new Map();
  for (const source of plan.sourceInventory ?? []) {
    inventoryById.set(source.id, source);
    const filePath = path.resolve(project.root, source.file ?? "");
    const record = await inspect(filePath, { kind: "master", sourceId: source.id, annotationTreatment: source.annotationLayer });
    if (record.metrics && source.width && source.height && (record.metrics.width !== source.width || record.metrics.height !== source.height)) {
      record.issues.push(issue("must-fix", "DECLARED_DIMENSION_MISMATCH", `Inventory declares ${source.width}×${source.height}, actual image is ${record.metrics.width}×${record.metrics.height}.`));
    }
  }

  for (const card of plan.cards ?? []) {
    for (const source of card.sources ?? []) {
      const inventory = inventoryById.get(source.image);
      if (!inventory) continue;
      const masterPath = path.resolve(project.root, inventory.file);
      const masterRecord = records.find((record) => record.kind === "master" && record.sourceId === source.image);
      if (source.crop && masterRecord?.metrics) {
        const [x, y, width, height] = source.crop;
        if (!width || !height || x + width > masterRecord.metrics.width || y + height > masterRecord.metrics.height) {
          masterRecord.issues.push(issue("must-fix", "CROP_OUT_OF_BOUNDS", `Card ${card.id} crop ${JSON.stringify(source.crop)} leaves source bounds.`, { cardId: card.id }));
        }
        const cropArea = Math.max(1, width * height);
        const sourceArea = masterRecord.metrics.width * masterRecord.metrics.height;
        if (cropArea / sourceArea < 0.006) masterRecord.issues.push(issue("review", "VERY_SMALL_CROP", `Card ${card.id} uses less than 0.6% of the master image; verify final legibility.`, { cardId: card.id }));
        const redactionArea = (source.redactions ?? []).reduce((total, rect) => total + rect[2] * rect[3], 0);
        if (redactionArea / cropArea > 0.35) masterRecord.issues.push(issue("review", "REDACTION_DOMINATES_CROP", `Declared redactions cover about ${Math.round(redactionArea / cropArea * 100)}% of the crop; verify that useful evidence remains.`, { cardId: card.id }));
      }
      if (source.publicAsset) {
        const derivedPath = path.resolve(project.root, source.publicAsset);
        const derived = await inspect(derivedPath, { kind: "public-asset", sourceId: source.image, cardId: card.id, annotationTreatment: source.annotationTreatment });
        if (derived.metrics && source.crop) {
          const cropRatio = source.crop[2] / source.crop[3];
          const derivedRatio = derived.metrics.width / derived.metrics.height;
          if (Math.abs(cropRatio - derivedRatio) / cropRatio > 0.035) derived.issues.push(issue("review", "DERIVED_ASPECT_MISMATCH", `Derived image ratio ${derivedRatio.toFixed(3)} differs from declared crop ratio ${cropRatio.toFixed(3)}; confirm it was not stretched or taken from another region.`));
        }
      } else if (inventory.privacyRisk === "high" && source.role !== "archive-only" && !(source.redactions ?? []).length) {
        const target = masterRecord ?? await inspect(masterPath, { kind: "master", sourceId: source.image });
        target.issues.push(issue("must-fix", "HIGH_RISK_MASTER_EXPOSED", `Card ${card.id} references a high-risk master without publicAsset, redactions, or archive-only handling.`, { cardId: card.id }));
      }
    }
  }

  const masters = records.filter((record) => record.kind === "master" && record.metrics);
  const duplicates = [];
  for (let left = 0; left < masters.length; left += 1) {
    for (let right = left + 1; right < masters.length; right += 1) {
      const distance = hamming(masters[left].metrics.perceptualHash, masters[right].metrics.perceptualHash);
      const sameGeometry = masters[left].metrics.width === masters[right].metrics.width && masters[left].metrics.height === masters[right].metrics.height;
      if (distance <= 2 && sameGeometry) duplicates.push({ sourceIds: [masters[left].sourceId, masters[right].sourceId], hashDistance: distance, severity: "review" });
    }
  }

  await browser.close();
  const allIssues = records.flatMap((record) => record.issues);
  const mustFixCount = allIssues.filter((item) => item.severity === "must-fix").length;
  const reviewCount = allIssues.filter((item) => item.severity === "review").length + duplicates.length;
  return {
    version: 1,
    generatedAt: new Date().toISOString(),
    input: project.planPath,
    thresholds: {
      lowInformation: "entropy < 0.55 and detailRatio < 0.004",
      sparseImage: "entropy < 1.05 and detailRatio < 0.012",
      activeEdge: "edgeActivity > 0.23",
      annotationResidue: "saturatedRedRatio > 0.012 after removed/restated treatment",
      duplicate: "64-bit average-hash distance <= 2 with identical geometry",
    },
    summary: { imageCount: records.length, mustFixCount, reviewCount, duplicatePairCount: duplicates.length },
    images: records,
    duplicates,
    verdict: mustFixCount ? "must-fix" : reviewCount ? "review" : "pass",
    note: "Pixel heuristics identify review suspects. They do not replace full-resolution semantic inspection, OCR, or privacy review.",
  };
}
