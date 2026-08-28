# Project Validation and Migration

## Contents

1. Unified command
2. JSON Schema contract
3. Claim–evidence coverage
4. Screenshot audit
5. Migration discipline

## 1. Unified command

Use the bundled CLI from the skill directory:

```bash
node scripts/teardown.mjs init /path/to/project
node scripts/teardown.mjs lint /path/to/project
node scripts/teardown.mjs migrate /path/to/project
node scripts/teardown.mjs migrate /path/to/project --write
node scripts/teardown.mjs render /path/to/project
node scripts/teardown.mjs review /path/to/project
```

- `init` copies the starter contract without overwriting existing files unless `--force` is explicit.
- `lint` validates project JSON, generates `claim-evidence-report.json`, and runs screenshot inspection by default.
- `migrate` is a dry run by default. Use `--write` to update the plan; it creates a versioned backup unless `--no-backup` is explicit.
- `render` runs lint first and blocks on `must-fix` findings.
- `review` refreshes coverage, screenshot, and geometry reports. It does not approve the human visual critique.

Use `--no-screenshots` only for a fast structural pass. Run the full screenshot audit before rendering and handoff.

## 2. JSON Schema contract

Treat the files under `schemas/` as the formal machine-readable contract:

- `series-plan.schema.json`
- `briefing-thesis.schema.json`
- `manifest.schema.json`
- `visual-critique.schema.json`
- `claim-evidence-report.schema.json`
- `screenshot-audit.schema.json`

Keep schemas compatible with existing projects when a field is genuinely optional. Put cross-file rules such as source-ID existence, unique roles, and claim coverage in semantic lint rather than forcing them into one JSON document.

Increase `series-plan.version` only when migration logic exists. Do not silently rewrite an old project during lint or render.

## 3. Claim–evidence coverage

The coverage report inventories four claim layers:

1. executive thesis: strength, shortcoming, and three takeaways;
2. transferable methods and borrow decisions;
3. every visual-card claim;
4. every public chapter interpretation.

For each claim, record:

- statement;
- evidence IDs;
- unknown evidence IDs;
- visual evidence IDs;
- current evidence IDs when status is known;
- must-fix and review findings.

Register non-image evidence such as live observations or Web sources under `series-plan.json.evidenceRegistry`:

```json
{
  "id": "OBS-001",
  "evidenceType": "user-observation",
  "claimStatus": "current",
  "description": "Observed failure state during authorized live testing",
  "source": "research-sources.md#live-test"
}
```

The linter also discovers evidence IDs listed in `evidence-ledger.md`, but explicit registry entries are stronger because they preserve type, currency, and source.

Treat these as hard failures:

- a non-cover claim has no evidence;
- a visual claim has no visual evidence;
- a card references an unknown source-inventory ID;
- an executive claim statement is empty.

Treat these as review prompts:

- a top-level conclusion depends on one item;
- an evidence ID is documented but not registered;
- one evidence item supports five or more claims;
- a claim uses historical, conflicted, or unknown-currentness evidence.

Coverage measures traceability, not truth. A 100% score does not prove that the evidence semantically entails the conclusion; inspect the claim boundary manually.

## 4. Screenshot audit

The screenshot audit uses full file loading plus downsampled pixel analysis. It checks:

- missing or unreadable images;
- declared versus actual master dimensions;
- crop bounds and extremely small crops;
- high-risk masters entering public cards without a safe derivative;
- declared redaction area relative to the crop;
- derived-image aspect ratio relative to the declared crop;
- nearly uniform or unusually sparse evidence;
- strong visual activity touching crop edges;
- saturated red residue after annotations were declared removed or restated;
- likely duplicate masters using a 64-bit average hash.

Hard failures are deterministic integrity errors. Pixel findings are review suspects because a red native control can resemble an annotation and a sparse UI can still be meaningful evidence.

The audit does not replace:

- OCR-level verification of complete first and last glyphs;
- semantic privacy review;
- inspection of native UI versus researcher markup;
- full-resolution and final-composition review.

Keep the thresholds recorded in `screenshot-audit.json` so a finding remains reproducible.

## 5. Migration discipline

The current plan contract is version 5. Migration adds:

- `evidenceRegistry` for non-image evidence;
- explicit source-inventory decisions;
- cover placement and board-ratio fields where missing;
- manifest version metadata.

Run migration without `--write` first. Review the change list and remaining Schema errors. Use `--write` only after confirming the resolved project root. Preserve the generated backup until the migrated project passes full lint, render, and review.
