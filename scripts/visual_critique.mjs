#!/usr/bin/env node
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";

function parseArgs(argv) {
  const args = {};
  for (let i = 2; i < argv.length; i += 2) args[argv[i].replace(/^--/, "")] = argv[i + 1];
  if (!args.html || !args.out) throw new Error("Usage: node visual_critique.mjs --html cards.html --out visual-geometry-report.json [--manifest manifest.json] [--gallery gallery.html]");
  return args;
}

async function loadPlaywright() {
  try { return await import("playwright"); } catch {}
  for (const candidate of [path.join(process.cwd(), "node_modules/playwright/index.js"), path.join(os.homedir(), "node_modules/playwright/index.js")]) {
    if (fs.existsSync(candidate)) return await import(pathToFileURL(candidate).href);
  }
  throw new Error("Playwright was not found. Install it in the project or user home node_modules directory.");
}

const args = parseArgs(process.argv);
const htmlPath = path.resolve(args.html);
const outPath = path.resolve(args.out);
const manifest = args.manifest ? JSON.parse(fs.readFileSync(path.resolve(args.manifest), "utf8")) : {};
const playwright = await loadPlaywright();
const browser = await playwright.chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: manifest.viewport ?? { width: 1800, height: 1600 }, deviceScaleFactor: 1 });
await page.goto(pathToFileURL(htmlPath).href);
await page.waitForLoadState("networkidle");
await page.evaluate(() => document.fonts.ready);

const selector = manifest.cardSelector ?? "[data-export-card]";
const screenshotSelector = manifest.screenshotSelector ?? "img[data-source-shot]";
const cards = await page.locator(selector).evaluateAll((nodes, imageSelector) => nodes.map((card) => {
  const cardRect = card.getBoundingClientRect();
  const area = Math.max(1, cardRect.width * cardRect.height);
  const rectOf = (node) => {
    const rect = node.getBoundingClientRect();
    return { left: rect.left - cardRect.left, top: rect.top - cardRect.top, width: rect.width, height: rect.height, areaRatio: (rect.width * rect.height) / area };
  };
  const meaningful = [...card.querySelectorAll("h1,h2,h3,p,strong,b,span,img,[data-check-bounds]")]
    .filter((node) => node.tagName === "IMG" || node.textContent?.trim())
    .map(rectOf)
    .filter((rect) => rect.width > 2 && rect.height > 2);
  const images = [...card.querySelectorAll(imageSelector)].map((node) => ({
    src: node.getAttribute("src"),
    ...rectOf(node),
    naturalWidth: node.naturalWidth,
    naturalHeight: node.naturalHeight,
  }));
  const title = card.querySelector("h1");
  const titleRect = title ? rectOf(title) : null;
  const bottom = meaningful.length ? Math.max(...meaningful.map((rect) => rect.top + rect.height)) : 0;
  const maxImage = images.length ? Math.max(...images.map((image) => image.areaRatio)) : 0;
  const tinyImages = images.filter((image) => image.width < cardRect.width * .24 || image.height < cardRect.height * .12).map((image) => image.src);
  const flags = [];
  if (bottom / cardRect.height < .72) flags.push({ code: "LOW_VERTICAL_USE", severity: "review", message: `Last meaningful content ends at ${Math.round(bottom / cardRect.height * 100)}% of card height.` });
  if (images.length && maxImage < .18) flags.push({ code: "NO_CLEAR_IMAGE_HERO", severity: "review", message: `Largest evidence image occupies only ${Math.round(maxImage * 100)}% of the card.` });
  if (tinyImages.length) flags.push({ code: "TINY_EVIDENCE", severity: "review", message: `${tinyImages.length} evidence image(s) may be too small at intended size.` });
  if (titleRect && titleRect.areaRatio > .2 && maxImage > .36) flags.push({ code: "TITLE_IMAGE_COMPETITION", severity: "review", message: "Large title and large evidence region may compete for first glance." });
  return {
    id: card.id || null,
    filename: card.dataset.filename || null,
    layout: card.dataset.layout || null,
    surface: card.dataset.surface || null,
    canvas: { width: cardRect.width, height: cardRect.height },
    verticalUse: Number((bottom / cardRect.height).toFixed(3)),
    largestEvidenceArea: Number(maxImage.toFixed(3)),
    evidenceCount: images.length,
    flags,
  };
}), screenshotSelector);

const repeatedRuns = [];
for (let i = 0; i < cards.length;) {
  let j = i + 1;
  while (j < cards.length && cards[j].layout === cards[i].layout) j += 1;
  if (j - i > 2) repeatedRuns.push({ layout: cards[i].layout, count: j - i, cardIds: cards.slice(i, j).map((card) => card.id) });
  i = j;
}

let gallery = null;
if (args.gallery) {
  const galleryPath = path.resolve(args.gallery);
  await page.goto(pathToFileURL(galleryPath).href);
  await page.waitForLoadState("networkidle");
  await page.evaluate(() => document.fonts.ready);
  gallery = await page.evaluate(() => {
    const board = document.querySelector("[data-cover-board]");
    const primary = document.querySelector('[data-cover-role="primary"]');
    const alternatives = [...document.querySelectorAll('[data-cover-role="alternative"]')];
    const notion = document.querySelector('[data-cover-role="notion"]');
    const flags = [];
    const horizontalOverflow = Math.max(0, document.documentElement.scrollWidth - window.innerWidth);
    const walkthroughImages = [...document.querySelectorAll("img[data-walkthrough-image]")];
    const failedWalkthroughImages = walkthroughImages.filter((img) => !img.complete || !img.naturalWidth || !img.naturalHeight).length;
    const distortedWalkthroughImages = walkthroughImages.filter((img) => {
      if (!img.naturalWidth || !img.naturalHeight) return false;
      const rect = img.getBoundingClientRect();
      return Math.abs((img.naturalWidth / img.naturalHeight) - (rect.width / rect.height)) > .002;
    }).length;
    if (horizontalOverflow > 2) flags.push({ code: "HORIZONTAL_OVERFLOW", severity: "must-fix", message: `Gallery overflows the viewport by ${Math.round(horizontalOverflow)}px.` });
    if (failedWalkthroughImages) flags.push({ code: "WALKTHROUGH_IMAGE_FAILED", severity: "must-fix", message: `${failedWalkthroughImages} walkthrough images did not load.` });
    if (distortedWalkthroughImages) flags.push({ code: "WALKTHROUGH_IMAGE_DISTORTED", severity: "must-fix", message: `${distortedWalkthroughImages} walkthrough images changed aspect ratio.` });
    if (!board || !primary || alternatives.length === 0 || !notion) {
      flags.push({ code: "COVER_CONTRACT_MISSING", severity: "must-fix", message: "Cover decision board needs primary, alternative, and Notion semantic zones." });
      return { horizontalOverflow, walkthroughImageCount: walkthroughImages.length, failedWalkthroughImages, distortedWalkthroughImages, flags };
    }
    const boardRect = board.getBoundingClientRect();
    const coverSection = board.closest("[data-section]");
    const publicChapters = [...document.querySelectorAll("[data-public-chapter]")];
    const mode = document.body.dataset.galleryMode || window.GALLERY_PRESENTATION?.mode || "publish";
    const placement = window.GALLERY_PRESENTATION?.cover?.placement;
    const coverAfterChapters = Boolean(coverSection) && publicChapters.every((chapter) => Boolean(chapter.compareDocumentPosition(coverSection) & Node.DOCUMENT_POSITION_FOLLOWING));
    const primaryRect = primary.getBoundingClientRect();
    const alternativeRects = alternatives.map((node) => node.getBoundingClientRect());
    const medianAlternativeWidth = alternativeRects.map((rect) => rect.width).sort((a, b) => a - b)[Math.floor(alternativeRects.length / 2)];
    const leadScale = primaryRect.width / Math.max(1, medianAlternativeWidth);
    const boardViewportRatio = boardRect.width / window.innerWidth;
    const topDelta = Math.max(...alternativeRects.map((rect) => Math.abs(rect.top - primaryRect.top)));
    if (leadScale < 1.3 || leadScale > 1.6) flags.push({ code: "COVER_LEAD_SCALE", severity: "must-fix", message: `Primary cover is ${leadScale.toFixed(2)}× an alternative; expected 1.3–1.6×.` });
    if (boardViewportRatio > .92) flags.push({ code: "COVER_BOARD_TOO_WIDE", severity: "must-fix", message: `Cover board occupies ${Math.round(boardViewportRatio * 100)}% of the viewport.` });
    if (topDelta > 3) flags.push({ code: "COVER_ROW_MISALIGNED", severity: "must-fix", message: `Vertical covers differ by ${Math.round(topDelta)}px at the top edge.` });
    if (mode === "publish" && placement === "after-chapters" && !coverAfterChapters) flags.push({ code: "COVER_PLACEMENT", severity: "must-fix", message: "Publish mode places the cover decision board before a public narrative chapter." });
    return {
      boardWidth: Math.round(boardRect.width),
      viewportWidth: window.innerWidth,
      boardViewportRatio: Number(boardViewportRatio.toFixed(3)),
      leadScale: Number(leadScale.toFixed(3)),
      alternativeCount: alternatives.length,
      topAlignmentDelta: Number(topDelta.toFixed(2)),
      placement,
      coverAfterChapters,
      horizontalOverflow,
      walkthroughImageCount: walkthroughImages.length,
      failedWalkthroughImages,
      distortedWalkthroughImages,
      flags,
    };
  });
}

const mustFixCount = cards.flatMap((card) => card.flags).filter((flag) => flag.severity === "must-fix").length
  + (gallery?.flags ?? []).filter((flag) => flag.severity === "must-fix").length;

const report = {
  version: 1,
  generatedAt: new Date().toISOString(),
  source: htmlPath,
  summary: {
    cardCount: cards.length,
    flaggedCardCount: cards.filter((card) => card.flags.length).length,
    repeatedCompositionRuns: repeatedRuns.length,
    mustFixCount,
  },
  repeatedRuns,
  cards,
  gallery,
  note: "Geometry flags identify review suspects, not aesthetic approval. Inspect full exports and the contact sheet, then complete visual-critique.json with location → problem → consequence → edit and zero must-fix items before handoff."
};
fs.writeFileSync(outPath, `${JSON.stringify(report, null, 2)}\n`);
await browser.close();
process.stdout.write(`${JSON.stringify(report.summary)}\n[visual-geometry] ${outPath}\n`);
