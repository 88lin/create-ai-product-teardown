#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { buildEvidenceCoverage, loadCoverageInputs } from "./lib/evidence-coverage.mjs";
import { locateProject, parseArgs, readJson, writeJson } from "./lib/project.mjs";
import { validateJsonFile, validateJsonSchema } from "./lib/schema-validator.mjs";
import { auditScreenshots } from "./lib/screenshot-audit.mjs";

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const skillDir = path.dirname(scriptDir);
const schemasDir = path.join(skillDir, "schemas");
const starterDir = path.join(skillDir, "assets", "starter");
const TARGET_PLAN_VERSION = 5;

function usage() {
  return `Usage:
  node scripts/teardown.mjs init <project-dir> [--force]
  node scripts/teardown.mjs lint <project-dir> [--no-screenshots] [--no-write-reports] [--json]
  node scripts/teardown.mjs migrate <project-dir> [--write] [--no-backup] [--json]
  node scripts/teardown.mjs render <project-dir>
  node scripts/teardown.mjs review <project-dir>`;
}

function runNode(script, args, cwd) {
  const result = spawnSync(process.execPath, [script, ...args], { cwd, stdio: "inherit" });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(`${path.basename(script)} exited with status ${result.status}`);
}

function formatErrors(label, errors) {
  return errors.map((error) => ({ severity: "must-fix", source: label, path: error.path, code: `SCHEMA_${error.keyword.toUpperCase()}`, message: error.message }));
}

function semanticPlanChecks(plan) {
  const issues = [];
  const sourceIds = (plan.sourceInventory ?? []).map((item) => item.id);
  const cardIds = (plan.cards ?? []).map((item) => item.id);
  for (const [label, ids] of [["source", sourceIds], ["card", cardIds]]) {
    const duplicates = [...new Set(ids.filter((id, index) => ids.indexOf(id) !== index))];
    for (const id of duplicates) issues.push({ severity: "must-fix", source: "series-plan", path: "$", code: `DUPLICATE_${label.toUpperCase()}_ID`, message: `Duplicate ${label} id: ${id}` });
  }
  const knownSources = new Set(sourceIds);
  for (const card of plan.cards ?? []) {
    for (const source of card.sources ?? []) if (!knownSources.has(source.image)) issues.push({ severity: "must-fix", source: "series-plan", path: `$.cards.${card.id}.sources`, code: "UNKNOWN_SOURCE_ID", message: `Card ${card.id} references ${source.image}, which is absent from sourceInventory.` });
  }
  const mode = plan.galleryPresentation?.mode;
  if (mode === "publish" && plan.galleryPresentation?.cover?.placement !== "after-chapters") issues.push({ severity: "must-fix", source: "series-plan", path: "$.galleryPresentation.cover.placement", code: "PUBLISH_COVER_PLACEMENT", message: "Publish mode requires cover placement after-chapters." });
  return issues;
}

function semanticThesisChecks(thesis) {
  if (!thesis) return [];
  const issues = [];
  const roles = (thesis.threeTakeaways ?? []).map((item) => item.role);
  const expected = ["core-advantage", "borrow-decision", "cognitive-upgrade"];
  for (const role of expected) if (roles.filter((item) => item === role).length !== 1) issues.push({ severity: "must-fix", source: "briefing-thesis", path: "$.threeTakeaways", code: "TAKEAWAY_ROLE_CONTRACT", message: `Exactly one ${role} takeaway is required.` });
  return issues;
}

async function lintProject(input, flags = {}) {
  const project = locateProject(input);
  const issues = [];
  const schemaJobs = [
    [project.planPath, "series-plan.schema.json", true],
    [project.thesisPath, "briefing-thesis.schema.json", false],
    [project.manifestPath, "manifest.schema.json", false],
    [project.critiquePath, "visual-critique.schema.json", false],
  ];
  for (const [filePath, schemaName, required] of schemaJobs) {
    if (!fs.existsSync(filePath)) {
      issues.push({ severity: required ? "must-fix" : "review", source: path.basename(filePath), path: "$", code: "FILE_MISSING", message: `${path.basename(filePath)} is missing.` });
      continue;
    }
    try {
      const result = validateJsonFile(filePath, path.join(schemasDir, schemaName));
      issues.push(...formatErrors(path.basename(filePath), result.errors));
    } catch (error) {
      issues.push({ severity: "must-fix", source: path.basename(filePath), path: "$", code: "INVALID_JSON", message: error.message });
    }
  }
  if (!fs.existsSync(project.planPath)) return { project, issues, coverage: null, screenshotAudit: null };
  const { plan, thesis } = loadCoverageInputs(project);
  issues.push(...semanticPlanChecks(plan), ...semanticThesisChecks(thesis));

  const coverage = buildEvidenceCoverage(project, plan, thesis);
  if (!flags["no-write-reports"]) writeJson(project.coveragePath, coverage);
  issues.push(...coverage.claims.flatMap((item) => item.issues.map((entry) => ({ ...entry, source: "claim-evidence", path: item.id }))));
  issues.push(...coverage.evidenceReuse.map((item) => ({ severity: "review", source: "claim-evidence", path: item.evidenceId, code: "EVIDENCE_REUSE_HOTSPOT", message: `${item.evidenceId} supports ${item.claimCount} claims; confirm the conclusions are not broader than the evidence.` })));

  let screenshotAudit = null;
  if (!flags["no-screenshots"]) {
    screenshotAudit = await auditScreenshots(project, plan);
    if (!flags["no-write-reports"]) writeJson(project.screenshotAuditPath, screenshotAudit);
    for (const record of screenshotAudit.images) for (const entry of record.issues) issues.push({ ...entry, source: "screenshot-audit", path: record.path });
    for (const duplicate of screenshotAudit.duplicates) issues.push({ severity: "review", source: "screenshot-audit", path: duplicate.sourceIds.join(" + "), code: "POSSIBLE_DUPLICATE", message: `Possible duplicate masters: ${duplicate.sourceIds.join(", ")}.` });
  }

  if (coverage && !flags["no-write-reports"]) {
    const result = validateJsonFile(project.coveragePath, path.join(schemasDir, "claim-evidence-report.schema.json"));
    issues.push(...formatErrors("claim-evidence-report.json", result.errors));
  }
  if (screenshotAudit && !flags["no-write-reports"]) {
    const result = validateJsonFile(project.screenshotAuditPath, path.join(schemasDir, "screenshot-audit.schema.json"));
    issues.push(...formatErrors("screenshot-audit.json", result.errors));
  }
  return { project, issues, coverage, screenshotAudit };
}

function migrateProject(input, flags = {}) {
  const project = locateProject(input);
  const originalPlan = readJson(project.planPath);
  const plan = structuredClone(originalPlan);
  const changes = [];
  if ((plan.version ?? 1) < TARGET_PLAN_VERSION) {
    changes.push(`series-plan version ${plan.version ?? 1} → ${TARGET_PLAN_VERSION}`);
    plan.version = TARGET_PLAN_VERSION;
  }
  if (!Array.isArray(plan.evidenceRegistry)) {
    plan.evidenceRegistry = [];
    changes.push("add evidenceRegistry[] for OBS/WEB/DOC evidence IDs");
  }
  const usedSources = new Set((plan.cards ?? []).flatMap((card) => (card.sources ?? []).map((source) => source.image)));
  for (const source of plan.sourceInventory ?? []) {
    if (!source.decision) {
      source.decision = usedSources.has(source.id) ? "used" : "clarify";
      changes.push(`add sourceInventory decision for ${source.id}: ${source.decision}`);
    }
  }
  const cover = plan.galleryPresentation?.cover;
  if (cover && !cover.placement) {
    cover.placement = plan.galleryPresentation.mode === "publish" ? "after-chapters" : "before-chapters";
    changes.push(`add cover placement: ${cover.placement}`);
  }
  if (cover && cover.maxBoardViewportRatio === undefined) {
    cover.maxBoardViewportRatio = 0.9;
    changes.push("add cover maxBoardViewportRatio: 0.9");
  }

  const schema = readJson(path.join(schemasDir, "series-plan.schema.json"));
  const errors = validateJsonSchema(plan, schema);
  const result = { project: project.root, targetVersion: TARGET_PLAN_VERSION, changes, schemaErrors: errors, wrote: false, backup: null };
  if (flags.write) {
    if (!flags["no-backup"]) {
      const backup = `${project.planPath}.v${originalPlan.version ?? 1}.bak`;
      fs.copyFileSync(project.planPath, backup);
      result.backup = backup;
    }
    writeJson(project.planPath, plan);
    const manifest = fs.existsSync(project.manifestPath) ? readJson(project.manifestPath) : null;
    if (manifest && manifest.version === undefined) {
      manifest.version = 1;
      writeJson(project.manifestPath, manifest);
      changes.push("add manifest version: 1");
    }
    result.wrote = true;
  }
  return result;
}

function initProject(output, flags = {}) {
  const root = path.resolve(output);
  fs.mkdirSync(root, { recursive: true });
  const files = ["briefing-thesis.json", "cards.html", "evidence-ledger.md", "gallery.html", "manifest.json", "series-plan.json", "visual-critique.json"];
  const created = [];
  const skipped = [];
  for (const name of files) {
    const source = path.join(starterDir, name);
    const target = path.join(root, name);
    if (fs.existsSync(target) && !flags.force) {
      skipped.push(name);
      continue;
    }
    fs.copyFileSync(source, target);
    created.push(name);
  }
  for (const directory of ["source/original-screenshots", "assets", "images"]) fs.mkdirSync(path.join(root, directory), { recursive: true });
  return { root, created, skipped };
}

function printLint(result, asJson) {
  const mustFix = result.issues.filter((item) => item.severity === "must-fix");
  const review = result.issues.filter((item) => item.severity === "review");
  const summary = {
    project: result.project.root,
    mustFixCount: mustFix.length,
    reviewCount: review.length,
    claimCoverage: result.coverage?.summary.claimCoverage ?? null,
    registeredCoverage: result.coverage?.summary.registeredCoverage ?? null,
    visualCoverage: result.coverage?.summary.visualCoverage ?? null,
    screenshotVerdict: result.screenshotAudit?.verdict ?? "skipped",
    reports: { coverage: result.project.coveragePath, screenshots: result.screenshotAudit ? result.project.screenshotAuditPath : null },
  };
  if (asJson) process.stdout.write(`${JSON.stringify({ summary, issues: result.issues }, null, 2)}\n`);
  else {
    process.stdout.write(`[lint] ${summary.project}\n`);
    process.stdout.write(`[coverage] claims ${(summary.claimCoverage ?? 0) * 100}% | registered ${(summary.registeredCoverage ?? 0) * 100}% | visual ${(summary.visualCoverage ?? 0) * 100}%\n`);
    process.stdout.write(`[screenshots] ${summary.screenshotVerdict}\n`);
    for (const item of result.issues) process.stdout.write(`[${item.severity}] ${item.code} ${item.path}: ${item.message}\n`);
    process.stdout.write(`[result] ${mustFix.length} must-fix, ${review.length} review\n`);
  }
  return mustFix.length ? 1 : 0;
}

const { positionals, flags } = parseArgs(process.argv.slice(2));
const [command, input = "."] = positionals;
if (!command || flags.help) {
  process.stdout.write(`${usage()}\n`);
  process.exit(command ? 0 : 1);
}

try {
  if (command === "init") {
    const result = initProject(input, flags);
    process.stdout.write(`${JSON.stringify(result, null, 2)}\n`);
  } else if (command === "lint") {
    const result = await lintProject(input, flags);
    process.exitCode = printLint(result, flags.json);
  } else if (command === "migrate") {
    const result = migrateProject(input, flags);
    process.stdout.write(`${JSON.stringify(result, null, 2)}\n`);
    if (result.schemaErrors.length) process.exitCode = 1;
  } else if (command === "render") {
    const project = locateProject(input);
    const lint = await lintProject(input, flags);
    if (printLint(lint, false)) throw new Error("Render blocked by lint must-fix issues.");
    runNode(path.join(scriptDir, "render_cards.mjs"), ["--html", project.cardsPath, "--manifest", project.manifestPath, "--out", project.imagesPath, "--plan", project.planPath, "--gallery-data", path.join(project.root, project.manifest.galleryData ?? "gallery-data.js")], project.root);
  } else if (command === "review") {
    const project = locateProject(input);
    const lint = await lintProject(input, flags);
    printLint(lint, false);
    if (!fs.existsSync(project.cardsPath)) throw new Error("cards.html is missing.");
    const args = ["--html", project.cardsPath, "--out", project.geometryPath, "--manifest", project.manifestPath];
    if (fs.existsSync(project.galleryPath)) args.push("--gallery", project.galleryPath);
    runNode(path.join(scriptDir, "visual_critique.mjs"), args, project.root);
    process.stdout.write(`[review] Complete the human visual-critique.json; geometry and screenshot flags are suspects, not approval.\n`);
  } else {
    throw new Error(`Unknown command: ${command}\n${usage()}`);
  }
} catch (error) {
  process.stderr.write(`[teardown] ${error.message}\n`);
  process.exitCode = 1;
}
