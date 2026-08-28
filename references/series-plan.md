# Series Plan and Layout Selection

## Contents

1. Why the plan exists
2. Required card fields
3. Required walkthrough fields
4. Layout decision matrix
5. Desktop and long-capture derivation
6. Channel outputs

## 1. Why the plan exists

Create `series-plan.json` after the claim map and before card HTML. It is the auditable contract between evidence and composition. Do not let layout decisions live only in CSS or memory.

A dynamic system means the number, canvas, and layout of cards follow evidence clusters and readability. It does not mean every uploaded image becomes a card.

## 2. Required card fields

Record for each card:

- stable card ID and public filename;
- narrative section and section sequence;
- one primary claim;
- layout archetype and target canvas;
- output channels such as `social`, `notion`, or `gallery`;
- every source image, its evidence role, fit mode, and optional crop rectangle;
- for every crop, the `requiredElements` that must remain visually complete and `cropReview: "passed"` only after standalone and final-composition inspection;
- whether the card is concise or deep-dive;
- `visualRole`: `hero`, `evidence`, `method`, `synthesis`, or `transition`;
- `focalElement`: the single element that must win the first glance;
- `evidenceDensity`: `low`, `medium`, or `high`;
- `composition`: the chosen spatial grammar, such as `hero-device`, `split`, `overview-detail`, `sequence`, `editorial`, or `diagram`;
- `rhythmRole`: `anchor`, `build`, `contrast`, `pause`, or `close`;
- any unresolved relationship, privacy issue, capture version, or public-asset transformation.

Use crop coordinates as `[x, y, width, height]` in original-image pixels. Keep the untouched original beside derived crops. Do not treat numeric bounds as proof of quality: record the semantic unit and the headings, labels, icons, controls, explanatory text, state, and result that must remain complete. A source item may use one of these roles: `hero`, `overview`, `detail`, `step`, `comparison`, `context`, or `archive-only`.

Keep section granularity coarser than interaction-step granularity. A section represents a reader question or product system; an individual onboarding, permission, import, or setup step is usually a card inside `Product introduction`, not a standalone section. Promote it only when it is central to the teardown thesis and supported by multiple independent proof regions.

For the source inventory, record `captureDate`, `captureVersion`, `claimStatus`, `privacyRisk`, and `annotationLayer` when known. For a public card source, use `publicAsset` plus `redactions` or `annotationTreatment` when the HTML references a safe derivative rather than the master. A high-risk source must identify one of those safeguards unless its role is `archive-only`.

Register non-image evidence under `evidenceRegistry` with a stable ID, evidence type, claim status, description, and source pointer. Use it for authorized live observations, official Web facts, independent reception evidence, and local documents referenced by `briefing-thesis.json`. Do not hide undocumented evidence IDs inside thesis fields; the coverage linter must be able to resolve every conclusion back to either `sourceInventory`, `evidenceRegistry`, or the evidence ledger.

## 3. Required walkthrough fields

When a Publish chapter uses `layout: "question-walkthrough"`, record under each item:

- `questionNo`, `title`, and a direct `answer`;
- `mechanism`, `boundary`, and optional `transfer`;
- ordered `steps` with `no`, `title`, `description`, `image`, and `alt`;
- `sourceType`, `relationship`, `requiredElements`, and `annotationTreatment` for every step.

Use one complete, privacy-safe screenshot per step by default. The number of steps follows the confirmed product path, not the number of social cards. Keep `cardIds` when the same chapter has curated social summaries, but do not require walkthrough steps and cards to match one-to-one. See [narrative-walkthrough.md](narrative-walkthrough.md) for the full contract.

## 4. Layout decision matrix

| Archetype | Use when | Typical surface | Default canvas |
|---|---|---|---|
| `mobile-single` | One mobile state proves the claim | mobile | 1080 × 1440 |
| `mobile-pair-flow` | Two confirmed states form a path or before/after | mobile | 1080 × 1440 |
| `mobile-three-state` | Three readable states explain a short sequence | mobile | 1080 × 1440 |
| `desktop-overview` | Overall information architecture or workspace structure matters | desktop/web | 1440 × 1080 |
| `product-brief-split` | A product introduction or decisive feature needs one complete interface view plus concise PM/design interpretation | desktop/web | 1440 × 1080 or 16:9 |
| `desktop-overview-detail` | A desktop overview needs one or two readable enlargements | desktop/web | 1440 × 1080 |
| `desktop-detail-focus` | One panel, control, or result proves the claim | desktop/web | 1080 × 1440 or 1440 × 1080 |
| `desktop-long-sequence` | A long page contains several consecutive proof regions | desktop/web | multiple cards; ratio per segment |
| `mixed-cross-device` | Cross-device continuity is itself the claim | mixed | 1080 × 1440 or 1440 × 1080 |
| `text-deep-dive` | A mechanism needs selective readable excerpts and explanation | any | 1080 × 1440 |
| `editorial-synthesis` | Several sourced opinions, comparisons, or user perspectives need a concise visual conclusion without a UI screenshot | web/research | ratio follows reading density |
| `notion-banner` | A horizontal archive cover carries product recognition and the teardown promise | mixed | 1500 × 600 or platform-safe equivalent |

Choose the archetype by asking:

1. What spatial relationship must remain visible?
2. Which text or control must be readable without zooming?
3. Is the screenshot proving structure, a detail, a sequence, or cross-device continuity?
4. Does the intended channel require a uniform social ratio?
5. After placing the headline, evidence, and conclusion, does meaningful content occupy at least roughly three quarters of the canvas?

If important interface text becomes visibly smaller than comfortable body copy at the target feed size, crop or split. Do not solve readability by shrinking the card headline or compressing the screenshot.

Do not select a layout because an existing card template already contains the right number of slots. Start with the sentence the reader must understand, then choose screenshots, text, numbers, contrasts, or a light diagram only when each element improves comprehension.

Choose the visual protagonist before the composition. If the focal element is the complete workspace, subordinate text and details. If the focal element is a compact control, crop it large and let the surrounding composition explain context. If the focal element is a product judgment, use evidence as support rather than forcing a tiny screenshot to pretend it is the hero.

Review neighboring cards as a sequence. Avoid more than two consecutive cards with the same composition, focal position, evidence scale, or repeated-box grammar unless the repetition itself communicates comparison. Use rhythm roles deliberately: an anchor establishes the section, build cards accumulate proof, contrast changes the visual or intellectual direction, pause reduces density, and close lands the judgment.

Use 3:4 as a mobile/social starting point, not a universal body-card rule. Shallow desktop crops, wide workspaces, comparison pairs, and compact control panels often need 4:3 or 16:10. If the evidence and copy naturally finish above roughly 75% of a tall card, choose a wider canvas or a denser composition; do not preserve a large empty lower field merely for ratio consistency.

## 5. Desktop and long-capture derivation

Treat a desktop master as a source from which several evidence assets may be derived:

1. **Archive original:** full-resolution source for Notion or audit.
2. **Overview:** contained image proving the screen structure.
3. **Detail crop:** readable region proving the specific claim.
4. **Social composition:** overview and details arranged for the publishing ratio.

For a long capture, identify proof regions before choosing a layout:

- use one overview plus one to three crops when the whole page provides orientation;
- use sequential cards when sections prove different claims;
- use a wide card when horizontal relationships matter;
- keep the complete source scrollable in the gallery or Notion even when it is absent from social cards.

Do not put a desktop screenshot inside a phone frame. Do not combine desktop and mobile merely because they belong to one product. Use `mixed-cross-device` only when the claim is about continuity, parity, or handoff between surfaces.

## 6. Channel outputs

One research source may create different deliverables:

- **Social card:** optimized for fast comprehension; 3:4 is common for mobile evidence and vertical reading, while desktop evidence may use 4:3 or 16:10 when that materially improves legibility and density.
- **Notion asset:** may preserve a wide card or the full original.
- **Review gallery:** accepts mixed ratios and gives wide cards more column span.
- **Publish walkthrough:** preserves the complete evidence path, one readable interface per step, with click-to-open full-size inspection and responsive single-column reading on narrow screens.

Record channels per card rather than forcing one universal series. The social series is a curated path; the Notion archive is the complete evidence base.

The public HTML report is also an explanatory surface. It may use more full screenshots than the social series when those screenshots are needed to make a mechanism understandable. Do not turn its complete walkthrough into a thumbnail wall or infer a product path from upload order.

When both social covers and a Notion cover exist, keep all cover assets in the same cover section in `series-plan.json`. Distinguish them by canvas, channel, and label; do not create a separate numbered story section for the Notion banner.

Record the Web placement separately from the social-card sequence under `galleryPresentation.cover.placement`. Use `after-chapters` for Publish mode so the report argument comes before the cover decision archive. Use `before-chapters` only for an internal Review mode whose active purpose is choosing a cover.
