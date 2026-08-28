# Private Sources, Versioning, and Desktop Agent Evidence

## Contents

1. Private-source acquisition ladder
2. Master, derived, and public assets
3. Privacy and annotation preflight
4. Version reconciliation
5. Desktop Agent control plane
6. Useful product lenses

## 1. Private-source acquisition ladder

Private Notion pages, logged-in workspaces, and local desktop apps may not be available through a connector or structured browser snapshot. Use the least fragile, least invasive route that preserves the user's authenticated context:

1. connected app or purpose-built read tool;
2. structured browser access in the existing logged-in session;
3. visible computer-use inspection for orientation;
4. the product's native export to Markdown, HTML, PDF, or an asset archive;
5. ask the user for an export only after safe in-scope routes fail.

Do not repeatedly retry the same timed-out extraction path. A native export is often better evidence than a stitched browser screenshot because it preserves original images, page order, and text without re-encoding. Keep the export archive and record how it was obtained.

## 2. Master, derived, and public assets

Maintain three separate layers:

- **Master:** untouched user-provided or exported source.
- **Derived asset:** crop, overview, or redacted version created from one known master.
- **Public composition:** card or report surface that may combine derived assets only after the relationship test passes.

Every derived asset should record source ID, source-pixel crop, redactions or covers, and intended public role. Never overwrite the master. Do not use a public crop as though it were the complete source when evaluating what the interface proves.

## 3. Privacy and annotation preflight

Inspect screenshots at original resolution before layout. Check at least:

- passwords, password hints, tokens, API keys, recovery codes;
- full local paths, usernames, workspace names, email addresses;
- personal memories, instructions, writing preferences, prompts, and file names;
- contacts, conversation text, comments, avatars, calendar items, and account identifiers;
- researcher arrows, handwritten notes, sticky notes, and review overlays.

Assign `privacyRisk` as `low`, `medium`, or `high`. High-risk sources should not enter a public card unless their source entry identifies a safe `publicAsset`, recorded redactions, or an `archive-only` role.

Researcher annotations are an interpretation layer, not product pixels. Quote the judgment in writing or rebuild it as a clearly external card annotation. Remove it from screenshots when it could be mistaken for native UI. If removal destroys important evidence, use a tighter crop or a different screenshot.

Prefer neutral covers or omission over blur for secrets. Blur can remain partly legible, reveal length, or attract attention. Use visible “privacy content hidden” treatment only when the existence and location of the hidden field is itself part of the claim.

## 4. Version reconciliation

Screenshots prove an observed historical state unless their capture version is known to match the current release. Build a small reconciliation matrix:

| Evidence clock | Record | What it can prove |
|---|---|---|
| Experience | user date, screenshot metadata, visible version | what the user actually encountered |
| Product | current homepage, download page, help center | current public positioning and availability |
| Implementation | changelog, release notes, technical docs | what changed and what limitations are acknowledged |

Use one of these statuses for date-sensitive claims: `current`, `historical`, `changed`, `conflicted`, or `unknown`.

When sources conflict:

1. quote or paraphrase each claim narrowly;
2. attach its date and source type;
3. prefer the newer direct source for current behavior;
4. preserve the contradiction when it reveals a trust, positioning, or implementation gap;
5. do not collapse marketing promises, UI copy, and technical facts into one statement.

## 5. Desktop Agent control plane

For a proactive or tool-using Agent, feature inventory is not enough. Audit five control surfaces:

1. **Permission:** can the user enable, scope, or refuse the action before it happens?
2. **Visibility:** can the user see what the Agent is doing and which resource it is touching?
3. **Undo:** can one action be reversed without resetting everything?
4. **Recovery:** can the product return to a known safe state after a bad sequence or restart?
5. **Cost observability:** can the user distinguish virtual product metaphors from real model or API cost?

Also search changelogs for execution failures: unconfirmed external actions, resurrected or duplicated state, permissions enforced only as prompt instructions, concurrent writes, and incomplete rollback. These incidents test whether the control plane exists in implementation rather than only in design language.

## 6. Useful product lenses

Apply only when supported by evidence:

- **Continuity before persona:** persistent state, time, memory, and activity traces create stronger “aliveness” than a character portrait alone.
- **Visible memory:** categorization, source labels, correction, deletion, and runtime status turn memory from a promise into a manageable asset.
- **Simple front, rich back:** a lightweight list or app entry can hide progressive fields, automation, and AI assistance without forcing complexity upfront.
- **Capability entry points:** applications, spaces, or tools can make Agent abilities discoverable instead of leaving users to guess what a chat box can do.
- **Emotional metaphor vs operational truth:** funding, mood, and energy may improve relationship design, but they cannot replace real budgets, limits, permissions, and logs.
