import fs from "node:fs";
import path from "node:path";

export function readJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

export function writeJson(filePath, value) {
  fs.writeFileSync(filePath, `${JSON.stringify(value, null, 2)}\n`);
}

export function locateProject(input = ".") {
  const requested = path.resolve(input);
  const candidates = [requested, path.join(requested, "visual")];
  const root = candidates.find((candidate) => fs.existsSync(path.join(candidate, "series-plan.json")) || fs.existsSync(path.join(candidate, "manifest.json")));
  if (!root) throw new Error(`Could not find series-plan.json or manifest.json under ${requested} or its visual/ directory`);
  const manifestPath = path.join(root, "manifest.json");
  const manifest = fs.existsSync(manifestPath) ? readJson(manifestPath) : {};
  const resolveManifestPath = (key, fallback) => path.resolve(root, manifest[key] ?? fallback);
  return {
    requested,
    root,
    projectRoot: path.basename(root) === "visual" ? path.dirname(root) : root,
    manifestPath,
    manifest,
    planPath: resolveManifestPath("seriesPlan", "series-plan.json"),
    thesisPath: resolveManifestPath("briefingThesis", "briefing-thesis.json"),
    critiquePath: resolveManifestPath("visualCritique", "visual-critique.json"),
    cardsPath: path.join(root, "cards.html"),
    galleryPath: path.join(root, "gallery.html"),
    imagesPath: path.join(root, "images"),
    coveragePath: path.join(root, "claim-evidence-report.json"),
    screenshotAuditPath: path.join(root, "screenshot-audit.json"),
    geometryPath: path.join(root, "visual-geometry-report.json"),
  };
}

export function resolveEvidenceLedger(project) {
  const candidates = [
    path.join(project.root, "evidence-ledger.md"),
    path.join(project.projectRoot, "evidence-ledger.md"),
  ];
  return candidates.find((candidate) => fs.existsSync(candidate)) ?? null;
}

export function parseLedgerEvidenceIds(markdown) {
  const ids = new Set();
  for (const line of markdown.split(/\r?\n/)) {
    const match = line.match(/^\|\s*((?:IMG|OBS|WEB|DOC|REF|SRC)-[A-Z0-9_-]+)\s*\|/i);
    if (match) ids.add(match[1]);
  }
  return ids;
}

export function parseArgs(argv) {
  const positionals = [];
  const flags = {};
  for (let index = 0; index < argv.length; index += 1) {
    const token = argv[index];
    if (!token.startsWith("--")) {
      positionals.push(token);
      continue;
    }
    const key = token.slice(2);
    const next = argv[index + 1];
    if (next && !next.startsWith("--")) {
      flags[key] = next;
      index += 1;
    } else {
      flags[key] = true;
    }
  }
  return { positionals, flags };
}
