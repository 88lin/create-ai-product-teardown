#!/usr/bin/env node
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildEvidenceCoverage } from "../scripts/lib/evidence-coverage.mjs";
import { validateJsonFile, validateJsonSchema } from "../scripts/lib/schema-validator.mjs";

const testsDir = path.dirname(fileURLToPath(import.meta.url));
const skillDir = path.dirname(testsDir);
const schemaDir = path.join(skillDir, "schemas");
const starterDir = path.join(skillDir, "assets", "starter");
const results = [];

function test(name, callback) {
  try {
    callback();
    results.push({ name, status: "passed" });
  } catch (error) {
    results.push({ name, status: "failed", error: error.stack ?? error.message });
  }
}

test("starter series plan passes its formal schema", () => {
  const result = validateJsonFile(path.join(starterDir, "series-plan.json"), path.join(schemaDir, "series-plan.schema.json"));
  assert.deepEqual(result.errors, []);
});

test("starter briefing thesis has a valid shape even while draft", () => {
  const result = validateJsonFile(path.join(starterDir, "briefing-thesis.json"), path.join(schemaDir, "briefing-thesis.schema.json"));
  assert.equal(result.errors.some((item) => item.keyword === "required"), false);
});

test("schema validator enforces crop review evidence", () => {
  const schema = JSON.parse(fs.readFileSync(path.join(schemaDir, "series-plan.schema.json"), "utf8"));
  const plan = JSON.parse(fs.readFileSync(path.join(starterDir, "series-plan.json"), "utf8"));
  plan.cards[0].sources = [{ image: "IMG-001", role: "hero", crop: [0, 0, 100, 100] }];
  const errors = validateJsonSchema(plan, schema);
  assert(errors.some((item) => item.path.endsWith("requiredElements")));
  assert(errors.some((item) => item.path.endsWith("cropReview")));
});

test("coverage engine detects unsupported visual claims", () => {
  const temporaryRoot = fs.mkdtempSync(path.join(os.tmpdir(), "teardown-coverage-"));
  const project = {
    root: temporaryRoot,
    projectRoot: temporaryRoot,
    planPath: path.join(temporaryRoot, "series-plan.json"),
    thesisPath: path.join(temporaryRoot, "briefing-thesis.json"),
  };
  const plan = {
    sourceInventory: [{ id: "IMG-001", claimStatus: "current" }],
    cards: [{ id: "card-supported", section: "核心亮点", claim: "Supported", sources: [{ image: "IMG-001" }] }, { id: "card-empty", section: "核心亮点", claim: "Unsupported", sources: [] }],
    galleryPresentation: { chapters: {} },
  };
  const report = buildEvidenceCoverage(project, plan, null);
  assert.equal(report.summary.claimCount, 2);
  assert.equal(report.summary.claimCoverage, 0.5);
  assert(report.claims.find((item) => item.id === "card.card-empty").issues.some((item) => item.code === "NO_EVIDENCE"));
});

test("coverage engine resolves non-image evidence registry entries", () => {
  const temporaryRoot = fs.mkdtempSync(path.join(os.tmpdir(), "teardown-registry-"));
  const project = {
    root: temporaryRoot,
    projectRoot: temporaryRoot,
    planPath: path.join(temporaryRoot, "series-plan.json"),
    thesisPath: path.join(temporaryRoot, "briefing-thesis.json"),
  };
  const plan = {
    sourceInventory: [],
    evidenceRegistry: [{ id: "OBS-001", evidenceType: "user-observation", claimStatus: "current", description: "Observed state" }],
    cards: [],
    galleryPresentation: { chapters: {} },
  };
  const thesis = {
    overallEvaluation: { strength: { statement: "Observed strength", evidenceIds: ["OBS-001"] }, shortcoming: { statement: "Observed boundary", evidenceIds: ["OBS-001"] } },
    threeTakeaways: [],
    transferableMethods: [],
    borrowNow: [],
    referenceOnly: [],
  };
  const report = buildEvidenceCoverage(project, plan, thesis);
  assert.equal(report.summary.registeredCoverage, 1);
  assert.equal(report.claims.flatMap((item) => item.unknownEvidenceIds).length, 0);
});

for (const result of results) process.stdout.write(`[${result.status}] ${result.name}${result.error ? `\n${result.error}\n` : "\n"}`);
const failures = results.filter((result) => result.status === "failed");
process.stdout.write(`[tests] ${results.length - failures.length}/${results.length} passed\n`);
if (failures.length) process.exitCode = 1;
