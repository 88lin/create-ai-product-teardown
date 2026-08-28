#!/usr/bin/env node
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";

function parseArgs(argv) {
  const args = {};
  for (let i = 2; i < argv.length; i += 2) args[argv[i].replace(/^--/, "")] = argv[i + 1];
  if (!args.html || !args.manifest || !args.out) {
    throw new Error("Usage: node render_cards.mjs --html cards.html --manifest manifest.json --out images [--plan series-plan.json] [--gallery-data gallery-data.js]");
  }
  return args;
}

async function loadPlaywright() {
  try { return await import("playwright"); } catch {}
  const candidates = [
    path.join(process.cwd(), "node_modules/playwright/index.js"),
    path.join(os.homedir(), "node_modules/playwright/index.js"),
  ];
  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) return await import(pathToFileURL(candidate).href);
  }
  throw new Error("Playwright was not found. Install it in the project or in the user home node_modules directory.");
}

const args = parseArgs(process.argv);
const html = path.resolve(args.html);
const manifestPath = path.resolve(args.manifest);
const outDir = path.resolve(args.out);
const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
const planPath = args.plan
  ? path.resolve(args.plan)
  : manifest.seriesPlan
    ? path.resolve(path.dirname(manifestPath), manifest.seriesPlan)
    : null;
const seriesPlan = planPath ? JSON.parse(fs.readFileSync(planPath, "utf8")) : null;
const galleryPresentation = seriesPlan?.galleryPresentation ?? null;
const thesisPath = manifest.briefingThesis ? path.resolve(path.dirname(manifestPath), manifest.briefingThesis) : null;
if (seriesPlan && !seriesPlan.templateMode) {
  if (!galleryPresentation || !["publish", "review"].includes(galleryPresentation.mode)) {
    throw new Error("A full visual teardown needs galleryPresentation.mode set to publish or review");
  }
  if (galleryPresentation.mode === "publish" && (!galleryPresentation.chapters || typeof galleryPresentation.chapters !== "object")) {
    throw new Error("Publish mode needs galleryPresentation.chapters");
  }
  if (!thesisPath || !fs.existsSync(thesisPath)) throw new Error("A full visual teardown requires briefing-thesis.json before rendering");
  const thesis = JSON.parse(fs.readFileSync(thesisPath, "utf8"));
  if (thesis.status !== "locked") throw new Error(`briefing-thesis.json must have status \"locked\" before rendering, found: ${thesis.status}`);
  if (typeof thesis.oneSentenceThesis !== "string" || !thesis.oneSentenceThesis.trim()) throw new Error("briefing-thesis.json needs oneSentenceThesis");
  if (!thesis.overallEvaluation || typeof thesis.overallEvaluation.statement !== "string" || !thesis.overallEvaluation.statement.trim()) throw new Error("briefing-thesis.json needs overallEvaluation.statement");
  for (const field of ["strength", "shortcoming"]) {
    const item = thesis.overallEvaluation[field];
    if (!item || typeof item.statement !== "string" || !item.statement.trim() || !Array.isArray(item.evidenceIds) || !item.evidenceIds.length) {
      throw new Error(`briefing-thesis.json overallEvaluation.${field} needs an evidence-backed statement`);
    }
  }
  if (!Array.isArray(thesis.threeTakeaways) || thesis.threeTakeaways.length !== 3) throw new Error("briefing-thesis.json needs exactly three takeaways");
  const requiredTakeawayRoles = new Set(["core-advantage", "borrow-decision", "cognitive-upgrade"]);
  for (const takeaway of thesis.threeTakeaways) {
    if (!requiredTakeawayRoles.has(takeaway.role) || typeof takeaway.statement !== "string" || !takeaway.statement.trim() || !Array.isArray(takeaway.evidenceIds) || !takeaway.evidenceIds.length) {
      throw new Error(`Invalid briefing takeaway: ${JSON.stringify(takeaway)}`);
    }
  }
  for (const field of ["mostLearnableDecision", "transferableMethods", "borrowNow", "referenceOnly"]) {
    const value = thesis[field];
    const items = Array.isArray(value) ? value : [value];
    if (!items.length || items.some((item) => !item || !Array.isArray(item.evidenceIds) || !item.evidenceIds.length)) {
      throw new Error(`briefing-thesis.json field ${field} needs evidence-backed content`);
    }
  }
}
fs.mkdirSync(outDir, { recursive: true });

const allowedRoles = new Set(["hero", "overview", "detail", "step", "comparison", "context", "archive-only"]);
const allowedChannels = new Set(["social", "notion", "gallery"]);
const allowedPrivacyRisks = new Set(["low", "medium", "high"]);
const allowedClaimStatuses = new Set(["current", "historical", "changed", "conflicted", "unknown"]);
const allowedAnnotationTreatments = new Set(["none", "removed", "restated", "retained-native"]);
const allowedVisualRoles = new Set(["hero", "evidence", "method", "synthesis", "transition"]);
const allowedEvidenceDensities = new Set(["low", "medium", "high"]);
const allowedCompositions = new Set(["hero-device", "split", "overview-detail", "sequence", "editorial", "diagram"]);
const allowedRhythmRoles = new Set(["anchor", "build", "contrast", "pause", "close"]);
const allowedDeviceTreatments = new Set(["macbook-shell", "monitor-shell", "browser-window", "phone-shell", "tablet-shell", "direct-crop", "mixed"]);
const physicalDeviceTreatments = new Set(["macbook-shell", "monitor-shell", "phone-shell", "tablet-shell"]);
const sourceInventory = new Map();
for (const source of seriesPlan?.sourceInventory ?? []) {
  if (!source.id) throw new Error(`Source inventory item is missing an id: ${JSON.stringify(source)}`);
  if (sourceInventory.has(source.id)) throw new Error(`Duplicate source id in series plan: ${source.id}`);
  if (source.privacyRisk && !allowedPrivacyRisks.has(source.privacyRisk)) {
    throw new Error(`Invalid privacyRisk for ${source.id}: ${source.privacyRisk}`);
  }
  if (source.claimStatus && !allowedClaimStatuses.has(source.claimStatus)) {
    throw new Error(`Invalid claimStatus for ${source.id}: ${source.claimStatus}`);
  }
  sourceInventory.set(source.id, source);
}
const planCards = new Map();
if (seriesPlan) {
  if (!Array.isArray(seriesPlan.cards)) throw new Error("series-plan.json must contain a cards array");
  for (const card of seriesPlan.cards) {
    if (!card.id || !card.filename || !card.claim || !card.layout || !card.surface) {
      throw new Error(`Series plan card is missing required fields: ${JSON.stringify(card)}`);
    }
    if (planCards.has(card.id)) throw new Error(`Duplicate card id in series plan: ${card.id}`);
    if (!card.canvas || !Number.isInteger(card.canvas.width) || !Number.isInteger(card.canvas.height)) {
      throw new Error(`Invalid canvas for ${card.id}`);
    }
    if (!seriesPlan.templateMode) {
      if (!allowedVisualRoles.has(card.visualRole)) throw new Error(`Invalid or missing visualRole for ${card.id}: ${card.visualRole}`);
      if (typeof card.focalElement !== "string" || !card.focalElement.trim()) throw new Error(`Missing focalElement for ${card.id}`);
      if (!allowedEvidenceDensities.has(card.evidenceDensity)) throw new Error(`Invalid or missing evidenceDensity for ${card.id}: ${card.evidenceDensity}`);
      if (!allowedCompositions.has(card.composition)) throw new Error(`Invalid or missing composition for ${card.id}: ${card.composition}`);
      if (!allowedRhythmRoles.has(card.rhythmRole)) throw new Error(`Invalid or missing rhythmRole for ${card.id}: ${card.rhythmRole}`);
      if (card.deviceTreatment && !allowedDeviceTreatments.has(card.deviceTreatment)) throw new Error(`Invalid deviceTreatment for ${card.id}: ${card.deviceTreatment}`);
      if (card.composition === "hero-device" && !physicalDeviceTreatments.has(card.deviceTreatment)) {
        throw new Error(`Hero-device card ${card.id} needs a physical deviceTreatment such as macbook-shell, monitor-shell, phone-shell, or tablet-shell`);
      }
    }
    if (!Array.isArray(card.channels) || !card.channels.length || card.channels.some((channel) => !allowedChannels.has(channel))) {
      throw new Error(`Invalid channels for ${card.id}: ${JSON.stringify(card.channels)}`);
    }
    for (const source of card.sources ?? []) {
      if (!source.image || !allowedRoles.has(source.role)) throw new Error(`Invalid source role in ${card.id}: ${JSON.stringify(source)}`);
      if (!seriesPlan.templateMode && !sourceInventory.has(source.image)) throw new Error(`Unknown source image in ${card.id}: ${source.image}`);
      if (source.publicAsset !== undefined && (typeof source.publicAsset !== "string" || !source.publicAsset.trim())) {
        throw new Error(`Invalid publicAsset in ${card.id}: ${JSON.stringify(source.publicAsset)}`);
      }
      if (source.annotationTreatment && !allowedAnnotationTreatments.has(source.annotationTreatment)) {
        throw new Error(`Invalid annotationTreatment in ${card.id}: ${source.annotationTreatment}`);
      }
      if (source.redactions !== undefined) {
        if (!Array.isArray(source.redactions) || source.redactions.some((rect) => !Array.isArray(rect) || rect.length !== 4 || rect.some((value) => !Number.isFinite(value) || value < 0))) {
          throw new Error(`Invalid redactions in ${card.id}: ${JSON.stringify(source.redactions)}`);
        }
      }
      const inventoryItem = sourceInventory.get(source.image);
      if (inventoryItem?.privacyRisk === "high" && source.role !== "archive-only" && !source.publicAsset && !source.redactions?.length) {
        throw new Error(`High-risk source ${source.image} in ${card.id} needs publicAsset, redactions, or archive-only role`);
      }
      if (source.crop) {
        if (!Array.isArray(source.crop) || source.crop.length !== 4 || source.crop.some((value) => !Number.isFinite(value) || value < 0)) {
          throw new Error(`Invalid crop rectangle in ${card.id}: ${JSON.stringify(source.crop)}`);
        }
        if (!seriesPlan.templateMode) {
          if (!Array.isArray(source.requiredElements) || !source.requiredElements.length || source.requiredElements.some((item) => typeof item !== "string" || !item.trim())) {
            throw new Error(`Cropped source in ${card.id} must list the UI elements that must remain complete in requiredElements`);
          }
          if (source.cropReview !== "passed") {
            throw new Error(`Cropped source in ${card.id} must pass a derived-asset completeness review before rendering`);
          }
        }
        if (inventoryItem?.width && inventoryItem?.height) {
          const [x, y, width, height] = source.crop;
          if (!width || !height || x + width > inventoryItem.width || y + height > inventoryItem.height) {
            throw new Error(`Crop leaves source bounds in ${card.id}: ${JSON.stringify(source.crop)}`);
          }
        }
      }
    }
    planCards.set(card.id, card);
  }
  if (!seriesPlan.templateMode && galleryPresentation?.mode === "publish") {
    const cover = galleryPresentation.cover;
    if (!cover || cover.layout !== "decision-board") throw new Error("Publish mode needs galleryPresentation.cover.layout set to decision-board");
    if (cover.placement !== "after-chapters") throw new Error('Publish mode needs galleryPresentation.cover.placement set to "after-chapters"');
    if (typeof cover.leadCardId !== "string" || !cover.leadCardId.trim()) throw new Error("Cover decision board needs leadCardId");
    if (!Array.isArray(cover.alternativeCardIds) || !cover.alternativeCardIds.length) throw new Error("Cover decision board needs alternativeCardIds");
    if (typeof cover.notionCardId !== "string" || !cover.notionCardId.trim()) throw new Error("Cover decision board needs notionCardId");
    const scale = cover.leadScale;
    if (!scale || !Number.isFinite(scale.min) || !Number.isFinite(scale.max) || scale.min < 1.2 || scale.max > 1.8 || scale.min > scale.max) {
      throw new Error("Cover decision board needs a sane leadScale, normally 1.3–1.6");
    }
    const allCoverIds = [cover.leadCardId, ...cover.alternativeCardIds, cover.notionCardId];
    if (new Set(allCoverIds).size !== allCoverIds.length) throw new Error("Cover decision board contains duplicate card ids");
    for (const id of allCoverIds) {
      const card = planCards.get(id);
      if (!card || card.section !== "封面候选") throw new Error(`Cover decision board references a missing or non-cover card: ${id}`);
    }
    if (planCards.get(cover.notionCardId)?.layout !== "notion-banner") throw new Error("galleryPresentation.cover.notionCardId must reference a notion-banner card");
  }
}

const playwright = await loadPlaywright();
const browser = await playwright.chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: manifest.viewport ?? { width: 1440, height: 1600 }, deviceScaleFactor: 1 });
await page.goto(pathToFileURL(html).href);
await page.waitForLoadState("networkidle");
await page.evaluate(() => document.fonts.ready);

const screenshotSelector = manifest.screenshotSelector ?? "img[data-source-shot]";
const distorted = await page.locator(screenshotSelector).evaluateAll((images) => images
  .filter((img) => img.naturalWidth && img.naturalHeight)
  .map((img) => ({
    src: img.getAttribute("src"),
    naturalRatio: img.naturalWidth / img.naturalHeight,
    renderedRatio: img.getBoundingClientRect().width / img.getBoundingClientRect().height,
    objectFit: getComputedStyle(img).objectFit,
  }))
  .filter((item) => Math.abs(item.naturalRatio - item.renderedRatio) > 0.002 && !["contain", "cover", "scale-down"].includes(item.objectFit)));
if (distorted.length) throw new Error(`Screenshot aspect ratio changed: ${JSON.stringify(distorted)}`);

const jobs = [];
if (Array.isArray(manifest.cards) && manifest.cards.length) {
  for (const item of manifest.cards) {
    const locator = page.locator(item.selector);
    if (await locator.count() !== 1) throw new Error(`Expected one card for ${item.selector}`);
    jobs.push({ locator, filename: item.filename, description: item.selector, id: (await locator.getAttribute("id")) });
  }
} else {
  const cardSelector = manifest.cardSelector ?? "[data-export-card]";
  const filenameAttribute = manifest.filenameAttribute ?? "data-filename";
  const cards = page.locator(cardSelector);
  const count = await cards.count();
  if (!count) throw new Error(`No exportable cards found with ${cardSelector}`);
  for (let index = 0; index < count; index += 1) {
    const locator = cards.nth(index);
    const filename = await locator.getAttribute(filenameAttribute);
    if (!filename) throw new Error(`Card ${index + 1} is missing ${filenameAttribute}`);
    jobs.push({ locator, filename, description: `${cardSelector}:nth(${index})`, id: (await locator.getAttribute("id")) });
  }
}

if (seriesPlan?.strict) {
  const renderedIds = new Set(jobs.map((item) => item.id));
  for (const item of jobs) if (!item.id || !planCards.has(item.id)) throw new Error(`Exported card is missing from series plan: ${item.id ?? item.description}`);
  for (const id of planCards.keys()) if (!renderedIds.has(id)) throw new Error(`Planned card is missing from HTML: ${id}`);
}

const galleryGroups = new Map();
for (const item of jobs) {
  const card = item.locator;
  const declaredArtDirection = await card.evaluate((node) => ({
    visualRole: node.dataset.visualRole ?? "",
    focalElement: node.dataset.focalElement ?? "",
    evidenceDensity: node.dataset.evidenceDensity ?? "",
    composition: node.dataset.composition ?? "",
    rhythmRole: node.dataset.rhythmRole ?? "",
    deviceTreatment: node.dataset.deviceTreatment ?? "",
  }));
  const boundsSelector = manifest.boundsSelector ?? "[data-check-bounds]";
  const outOfBounds = await card.evaluate((root, childSelector) => {
    const rootRect = root.getBoundingClientRect();
    return [...root.querySelectorAll(childSelector)].map((node) => {
      const rect = node.getBoundingClientRect();
      return { text: node.textContent.trim().slice(0, 60), left: rect.left, top: rect.top, right: rect.right, bottom: rect.bottom };
    }).filter((rect) => rect.left < rootRect.left - 1 || rect.top < rootRect.top - 1 || rect.right > rootRect.right + 1 || rect.bottom > rootRect.bottom + 1);
  }, boundsSelector);
  if (outOfBounds.length) throw new Error(`Elements leave ${item.description}: ${JSON.stringify(outOfBounds)}`);
  const imageOverlap = await card.evaluate((root, childSelector) => {
    const images = [...root.querySelectorAll(childSelector)].map((node) => ({
      src: node.getAttribute("src"),
      rect: node.getBoundingClientRect(),
    }));
    const overlaps = [];
    for (let i = 0; i < images.length; i += 1) {
      for (let j = i + 1; j < images.length; j += 1) {
        const a = images[i].rect;
        const b = images[j].rect;
        const width = Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left));
        const height = Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top));
        if (width * height > 16) overlaps.push([images[i].src, images[j].src]);
      }
    }
    return { overlaps, reason: root.dataset.imageOverlapReason ?? "" };
  }, screenshotSelector);
  if (imageOverlap.overlaps.length && !imageOverlap.reason.trim()) {
    throw new Error(`Screenshot overlap needs data-image-overlap-reason in ${item.description}: ${JSON.stringify(imageOverlap.overlaps)}`);
  }
  const size = await card.evaluate((node) => ({ width: node.offsetWidth, height: node.offsetHeight }));
  const declared = await card.evaluate((node) => ({
    filename: node.dataset.filename,
    layout: node.dataset.layout,
    surface: node.dataset.surface,
  }));
  const planned = planCards.get(item.id);
  if (planned) {
    if (planned.filename !== item.filename || declared.filename !== item.filename) throw new Error(`Filename mismatch for ${item.id}`);
    if (planned.layout !== declared.layout) throw new Error(`Layout mismatch for ${item.id}: ${declared.layout} vs ${planned.layout}`);
    if (planned.surface !== declared.surface) throw new Error(`Surface mismatch for ${item.id}: ${declared.surface} vs ${planned.surface}`);
    if (planned.canvas.width !== size.width || planned.canvas.height !== size.height) {
      throw new Error(`Canvas mismatch for ${item.id}: rendered ${size.width}x${size.height}, planned ${planned.canvas.width}x${planned.canvas.height}`);
    }
    if (!seriesPlan.templateMode) {
      for (const field of ["visualRole", "focalElement", "evidenceDensity", "composition", "rhythmRole"]) {
        if (declaredArtDirection[field] !== planned[field]) throw new Error(`Art-direction mismatch for ${item.id}.${field}: ${declaredArtDirection[field]} vs ${planned[field]}`);
      }
      if ((planned.deviceTreatment ?? "") !== declaredArtDirection.deviceTreatment) {
        throw new Error(`Art-direction mismatch for ${item.id}.deviceTreatment: ${declaredArtDirection.deviceTreatment} vs ${planned.deviceTreatment ?? ""}`);
      }
    }
  }
  await card.screenshot({ path: path.join(outDir, item.filename), type: "png" });
  process.stdout.write(`[rendered] ${item.filename} ${size.width}x${size.height}\n`);

  const metadata = await card.evaluate((node) => ({
    index: node.dataset.groupIndex ?? "99",
    title: node.dataset.groupTitle ?? "其他",
    desc: node.dataset.groupDesc ?? "",
    label: node.dataset.label ?? node.dataset.filename ?? "未命名卡片",
    layout: node.dataset.layout ?? "unspecified",
    surface: node.dataset.surface ?? "unspecified",
    reviewMode: node.dataset.reviewMode ?? "public",
    reviewNoteTitle: node.dataset.reviewNoteTitle ?? "",
    reviewNote: (node.dataset.reviewNote ?? "").split("|").map((item) => item.trim()).filter(Boolean),
  }));
  if (metadata.reviewMode !== "internal" && metadata.reviewNote.length) {
    if (!metadata.reviewNoteTitle.trim()) throw new Error(`Public gallery annotation in ${item.description} needs a reader-facing data-review-note-title`);
    const publicNoteCopy = [metadata.reviewNoteTitle, ...metadata.reviewNote].join(" ");
    const forbiddenPublicNoteTerms = ["画布短注", "REVIEW NOTE", "评审说明", "这张图证明", "值得看", "证据角色", "布局原因"];
    const hit = forbiddenPublicNoteTerms.find((term) => publicNoteCopy.includes(term));
    if (hit) throw new Error(`Public gallery annotation in ${item.description} contains internal language: ${hit}`);
  }
  const key = `${metadata.index}\u0000${metadata.title}`;
  if (!galleryGroups.has(key)) galleryGroups.set(key, [metadata.index, metadata.title, metadata.desc, []]);
  galleryGroups.get(key)[3].push({
    cardId: item.id,
    src: item.filename,
    label: metadata.label,
    width: size.width,
    height: size.height,
    span: size.width / size.height > 1.15 ? "wide" : "normal",
    layout: metadata.layout,
    surface: metadata.surface,
    noteTitle: metadata.reviewNoteTitle,
    note: metadata.reviewNote,
  });
}

const galleryDataTarget = args["gallery-data"]
  ? path.resolve(args["gallery-data"])
  : manifest.galleryData
    ? path.resolve(path.dirname(manifestPath), manifest.galleryData)
    : null;
if (galleryDataTarget) {
  if (seriesPlan && !seriesPlan.templateMode && galleryPresentation?.mode === "publish") {
    for (const [key, group] of galleryGroups) {
      const [index, title, , items] = group;
      if (index === "00") continue;
      const chapter = galleryPresentation.chapters[index];
      if (!chapter) throw new Error(`Publish mode needs interpretation for gallery chapter ${index} ${title}`);
      if (chapter.copyPolicy === "card-only") {
        if (typeof chapter.reason !== "string" || !chapter.reason.trim()) {
          throw new Error(`Chapter ${index} uses card-only copyPolicy without a public-facing reason`);
        }
        continue;
      }
      if (typeof chapter.headline !== "string" || !chapter.headline.trim()) {
        throw new Error(`Publish chapter ${index} needs a reader-facing headline`);
      }
      if (!Array.isArray(chapter.items) || !chapter.items.length) {
        throw new Error(`Publish chapter ${index} needs interpretation items`);
      }
      const covered = new Set();
      for (const interpretation of chapter.items) {
        const cardIds = Array.isArray(interpretation.cardIds) ? interpretation.cardIds : [];
        for (const cardId of cardIds) covered.add(cardId);
        if (chapter.layout === "question-walkthrough") {
          for (const field of ["questionNo", "title", "answer", "mechanism", "boundary"]) {
            if (typeof interpretation[field] !== "string" || !interpretation[field].trim()) {
              throw new Error(`Question walkthrough ${index} item needs ${field}`);
            }
          }
          if (!Array.isArray(interpretation.steps) || !interpretation.steps.length) {
            throw new Error(`Question walkthrough ${index} item needs ordered steps`);
          }
          const allowedRelationships = new Set(["entry", "context", "assignment", "state-change", "execution", "feedback", "result", "boundary"]);
          for (const step of interpretation.steps) {
            for (const field of ["no", "title", "description", "image", "alt", "sourceType", "relationship", "annotationTreatment"]) {
              if (typeof step[field] !== "string" || !step[field].trim()) {
                throw new Error(`Question walkthrough ${index} step needs ${field}`);
              }
            }
            if (!allowedRelationships.has(step.relationship)) {
              throw new Error(`Question walkthrough ${index} step has unsupported relationship: ${step.relationship}`);
            }
            if (!Array.isArray(step.requiredElements) || !step.requiredElements.length) {
              throw new Error(`Question walkthrough ${index} step needs requiredElements`);
            }
          }
        } else if (!cardIds.length) {
          throw new Error(`Publish chapter ${index} has an interpretation item without cardIds`);
        } else if (chapter.layout === "method-split") {
          for (const field of ["problem", "mechanism", "reuseCondition"]) {
            if (typeof interpretation[field] !== "string" || !interpretation[field].trim()) {
              throw new Error(`Method chapter ${index} item needs ${field}`);
            }
          }
        } else {
          for (const field of ["what", "why"]) {
            if (typeof interpretation[field] !== "string" || !interpretation[field].trim()) {
              throw new Error(`Publish chapter ${index} item needs ${field}`);
            }
          }
        }
      }
      const uncovered = items.map((item) => item.cardId).filter((cardId) => !covered.has(cardId));
      if (uncovered.length) throw new Error(`Publish chapter ${index} has cards without interpretation: ${uncovered.join(", ")}`);
    }
  }
  fs.writeFileSync(
    galleryDataTarget,
    `window.GALLERY_GROUPS = ${JSON.stringify([...galleryGroups.values()], null, 2)};\nwindow.GALLERY_PRESENTATION = ${JSON.stringify(galleryPresentation ?? { mode: "review", chapters: {} }, null, 2)};\n`,
  );
  process.stdout.write(`[gallery] ${galleryDataTarget}\n`);
}

await browser.close();
