import fs from "node:fs";
import { parseLedgerEvidenceIds, readJson, resolveEvidenceLedger } from "./project.mjs";

function populated(value) {
  return typeof value === "string" && value.trim().length > 0;
}

function claim(id, layer, statement, evidenceIds, extra = {}) {
  return {
    id,
    layer,
    statement: typeof statement === "string" ? statement.trim() : "",
    evidenceIds: [...new Set((evidenceIds ?? []).filter(populated))],
    ...extra,
  };
}

function thesisClaims(thesis) {
  if (!thesis) return [];
  const output = [];
  const overall = thesis.overallEvaluation ?? {};
  output.push(claim("thesis.overall.strength", "executive-thesis", overall.strength?.statement, overall.strength?.evidenceIds, { importance: "top-level" }));
  output.push(claim("thesis.overall.shortcoming", "executive-thesis", overall.shortcoming?.statement, overall.shortcoming?.evidenceIds, { importance: "top-level" }));
  for (const [index, item] of (thesis.threeTakeaways ?? []).entries()) output.push(claim(`thesis.takeaway.${item.role ?? index + 1}`, "executive-thesis", item.statement, item.evidenceIds, { importance: "top-level" }));
  if (thesis.mostLearnableDecision) output.push(claim("thesis.most-learnable", "method", thesis.mostLearnableDecision.statement, thesis.mostLearnableDecision.evidenceIds, { importance: "top-level" }));
  for (const [index, item] of (thesis.transferableMethods ?? []).entries()) output.push(claim(`thesis.method.${index + 1}`, "method", item.method ?? item.statement, item.evidenceIds, { importance: "supporting" }));
  for (const [index, item] of (thesis.borrowNow ?? []).entries()) output.push(claim(`thesis.borrow-now.${index + 1}`, "borrow-decision", item.move ?? item.statement, item.evidenceIds, { importance: "supporting" }));
  for (const [index, item] of (thesis.referenceOnly ?? []).entries()) output.push(claim(`thesis.reference-only.${index + 1}`, "borrow-decision", item.idea ?? item.statement, item.evidenceIds, { importance: "supporting" }));
  return output.filter((item) => item.statement || item.evidenceIds.length);
}

function cardClaims(plan) {
  return (plan.cards ?? []).map((card) => claim(
    `card.${card.id}`,
    card.section === "封面候选" ? "cover" : "card",
    card.claim,
    (card.sources ?? []).map((source) => source.image),
    { importance: card.section === "封面候选" ? "supporting" : "top-level", cardId: card.id },
  ));
}

function chapterClaims(plan, cardsById) {
  const output = [];
  for (const [chapterNo, chapter] of Object.entries(plan.galleryPresentation?.chapters ?? {})) {
    for (const [index, item] of (chapter.items ?? []).entries()) {
      const cardIds = item.cardIds ?? [];
      const evidenceIds = cardIds.flatMap((cardId) => (cardsById.get(cardId)?.sources ?? []).map((source) => source.image));
      const statement = [item.title, item.what, item.why, item.problem, item.mechanism, item.reuseCondition, item.answer, item.boundary].filter(populated).join(" ");
      output.push(claim(`chapter.${chapterNo}.${index + 1}`, "gallery-interpretation", statement, evidenceIds, { importance: "supporting", cardIds }));
    }
  }
  return output;
}

function statusForEvidence(id, registry) {
  const item = registry.get(id);
  if (!item) return "unknown";
  return item.claimStatus ?? "unknown";
}

export function buildEvidenceCoverage(project, plan, thesis = null) {
  const registry = new Map();
  for (const source of plan.sourceInventory ?? []) registry.set(source.id, { ...source, evidenceType: "visual" });
  for (const source of plan.evidenceRegistry ?? []) registry.set(source.id, source);
  const ledgerPath = resolveEvidenceLedger(project);
  if (ledgerPath) {
    const ledgerIds = parseLedgerEvidenceIds(fs.readFileSync(ledgerPath, "utf8"));
    for (const id of ledgerIds) if (!registry.has(id)) registry.set(id, { id, evidenceType: id.startsWith("IMG-") ? "visual" : "documented", claimStatus: "unknown", discoveredFrom: "evidence-ledger.md" });
  }

  const cardsById = new Map((plan.cards ?? []).map((card) => [card.id, card]));
  const claims = [...thesisClaims(thesis), ...cardClaims(plan), ...chapterClaims(plan, cardsById)];
  const evidenceUse = new Map();
  for (const item of claims) for (const id of item.evidenceIds) evidenceUse.set(id, [...(evidenceUse.get(id) ?? []), item.id]);

  const assessedClaims = claims.map((item) => {
    const unknownEvidenceIds = item.evidenceIds.filter((id) => !registry.has(id));
    const visualEvidenceIds = item.evidenceIds.filter((id) => registry.get(id)?.evidenceType === "visual" || id.startsWith("IMG-"));
    const currentEvidenceIds = item.evidenceIds.filter((id) => statusForEvidence(id, registry) === "current");
    const issues = [];
    if (!item.statement) issues.push({ severity: "must-fix", code: "EMPTY_CLAIM", message: "Claim has no statement." });
    if (!item.evidenceIds.length) issues.push({ severity: item.layer === "cover" ? "review" : "must-fix", code: "NO_EVIDENCE", message: "Claim has no evidence ID." });
    if (unknownEvidenceIds.length) issues.push({ severity: "review", code: "UNKNOWN_EVIDENCE", message: `Evidence IDs are not registered: ${unknownEvidenceIds.join(", ")}.` });
    if (["card", "cover"].includes(item.layer) && item.evidenceIds.length && !visualEvidenceIds.length) issues.push({ severity: "must-fix", code: "NO_VISUAL_EVIDENCE", message: "Visual claim has no visual evidence ID." });
    if (item.importance === "top-level" && item.evidenceIds.length === 1) issues.push({ severity: "review", code: "SINGLE_SOURCE_TOP_LEVEL", message: "Top-level claim depends on one evidence item; confirm its scope and boundary." });
    return { ...item, unknownEvidenceIds, visualEvidenceIds, currentEvidenceIds, issues };
  });

  const total = assessedClaims.length;
  const withEvidence = assessedClaims.filter((item) => item.evidenceIds.length).length;
  const fullyRegistered = assessedClaims.filter((item) => item.evidenceIds.length && !item.unknownEvidenceIds.length).length;
  const visualClaims = assessedClaims.filter((item) => ["card", "cover"].includes(item.layer));
  const visualSupported = visualClaims.filter((item) => item.visualEvidenceIds.length).length;
  const mustFixCount = assessedClaims.flatMap((item) => item.issues).filter((issue) => issue.severity === "must-fix").length;
  const reviewCount = assessedClaims.flatMap((item) => item.issues).filter((issue) => issue.severity === "review").length;
  const reusedEvidence = [...evidenceUse.entries()]
    .filter(([, claimIds]) => claimIds.length >= 5)
    .map(([evidenceId, claimIds]) => ({ evidenceId, claimCount: claimIds.length, claimIds, severity: "review" }))
    .sort((a, b) => b.claimCount - a.claimCount);

  return {
    version: 1,
    generatedAt: new Date().toISOString(),
    inputs: {
      seriesPlan: project.planPath,
      briefingThesis: fs.existsSync(project.thesisPath) ? project.thesisPath : null,
      evidenceLedger: ledgerPath,
    },
    summary: {
      claimCount: total,
      withEvidence,
      claimCoverage: total ? Number((withEvidence / total).toFixed(3)) : 1,
      fullyRegistered,
      registeredCoverage: total ? Number((fullyRegistered / total).toFixed(3)) : 1,
      visualClaimCount: visualClaims.length,
      visualSupported,
      visualCoverage: visualClaims.length ? Number((visualSupported / visualClaims.length).toFixed(3)) : 1,
      evidenceItemCount: registry.size,
      mustFixCount,
      reviewCount: reviewCount + reusedEvidence.length,
    },
    claims: assessedClaims,
    evidenceReuse: reusedEvidence,
    verdict: mustFixCount ? "must-fix" : reviewCount || reusedEvidence.length ? "review" : "pass",
  };
}

export function loadCoverageInputs(project) {
  const plan = readJson(project.planPath);
  const thesis = fs.existsSync(project.thesisPath) ? readJson(project.thesisPath) : null;
  return { plan, thesis };
}
