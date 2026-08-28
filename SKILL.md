---
name: create-ai-product-teardown
description: Create source-backed AI product teardowns from user screenshots, private notes, personal observations, research questions, local exports, and web research, then turn them into a concise Markdown knowledge asset and an optional polished visual card series, question-led cross-screen walkthrough, review gallery, Xiaohongshu covers, and Notion cover. Use when the user asks for AI 产品拆解、产品体验分析、截图驱动研究、竞品图卡、Notion 沉淀、小红书产品分析封面，or wants mobile, Mac, desktop, web, long-page, or mixed-device screenshots mapped to claims without distortion, privacy leaks, stale-version claims, or false relationships. Also use when revising an existing teardown series, choosing dynamic card counts and layouts, deciding which screenshots belong together, explaining how a product mechanism works across several interfaces, auditing a desktop Agent control plane, or converting a long research process into a reusable visual narrative.
---

# Create an AI Product Teardown

Build the teardown as an evidence system first and a visual system second. Preserve the user's original judgments, verify unstable facts, and never infer screenshot relationships from upload order.

## Read the relevant references

- Read [research-and-writing.md](references/research-and-writing.md) before researching or drafting Markdown.
- Read [screenshot-and-layout.md](references/screenshot-and-layout.md) before classifying, cropping, combining, or framing screenshots.
- Read [series-plan.md](references/series-plan.md) before converting evidence clusters into cards, especially for desktop, long-page, or mixed-device inputs.
- Read [series-and-canvas.md](references/series-and-canvas.md) before planning cards, covers, a Notion banner, or the review gallery.
- Read [narrative-walkthrough.md](references/narrative-walkthrough.md) when a product mechanism spans several interfaces, the user supplies a consecutive screenshot path, or the public report must explain how the product works step by step.
- Read [quality-gates.md](references/quality-gates.md) before rendering and again before handoff.
- Read [executive-thesis-and-art-direction.md](references/executive-thesis-and-art-direction.md) before the claim map, before choosing layouts, and again during post-render critique.
- Read [private-desktop-evidence.md](references/private-desktop-evidence.md) when inputs come from a private page or local app, contain annotations or personal data, may show an older version, or cover a proactive desktop Agent.
- Read [open-questions.md](references/open-questions.md) when the source set contains long desktop captures, mixed surfaces, or unusually text-heavy evidence.
- Read [companion-agent-lens.md](references/companion-agent-lens.md) when the product uses a character, pet, relationship, ongoing life simulation, proactive return, or companion framing.
- Read [project-tooling.md](references/project-tooling.md) before initializing, linting, migrating, rendering, or reviewing a teardown project.

## Establish the output contract

Infer the smallest deliverable that satisfies the request. Do not force every output on every task.

For a full teardown, default to:

1. A concise Markdown knowledge asset with no embedded images.
2. A visual series made from real evidence screenshots.
3. A standalone public-facing HTML teardown report that pairs readable evidence with chapter interpretation.
4. Exactly four cover viewpoints by default: premium product poster, AI product manager teardown, AI product deep teardown, and one evidence-led free interpretation. Change the count only when the user explicitly asks.
5. A separate horizontal Notion cover asset after the card system is stable. In the HTML report, place it inside the same `00 封面候选` group as the four vertical covers and label the two formats explicitly. In Publish mode, render this decision group after the narrative chapters; do not turn it into a narrative chapter.
6. A `briefing-thesis.json` that controls the argument and a `visual-critique.json` that records the last post-render review for a full visual teardown.
7. A generated `claim-evidence-report.json` and `screenshot-audit.json` for a full visual teardown.

Treat an internal compact review wall as an optional inspection mode, never as the default public deliverable. Use it to compare candidates and series rhythm; do not mistake it for the report readers will consume.

Assign a writing register before drafting each surface. A social cover may use a concise click-oriented benefit or tension; a body card must make an evidence-backed product judgment; gallery interpretation must use formal product-manager or competitive-analysis language to explain what the mechanism is and why it matters; Markdown remains the compact but richer research archive. Do not reuse one sentence unchanged across these surfaces. Treat card labels, chapter labels, footers, captions, and gallery-side notes as public writing too. In non-cover content, prefer product concepts such as positioning, capability, information architecture, interaction path, usage cost, feedback loop, dependency, risk, and validation condition over conversational hooks or metaphor-led slogans. This is a language system, not a fixed sentence template or visual style; read [research-and-writing.md](references/research-and-writing.md) for the detailed contract.

Keep editable HTML, rendering code, source screenshots, and exported images separate.

## Follow the workflow

### 1. Inventory before interpretation

Create a working evidence ledger for every input image. Record:

- stable image ID;
- device or surface: mobile, desktop, web, tablet, marketing page, or external content;
- role: product evidence, supporting evidence, information input, or style reference;
- the single claim it can prove;
- known relationship to other images;
- source geometry and whether it is a long capture;
- capture date/version when known;
- privacy risk, researcher annotations, and required public transformations.

Treat articles, public comments, and the user's background material as information input unless they directly prove the claim on the same card. Treat design examples as style references only.

### 2. Separate three kinds of knowledge

Keep these layers distinct until synthesis:

- **User judgment:** valuable interpretation and desired emphasis; preserve its intent.
- **Visual evidence:** what the interface visibly proves.
- **Web evidence:** current facts, official mechanics, release information, reputation, and independent reactions.

Do not turn a user hypothesis into a fact. Do not let generic web commentary overwrite a sharp first-hand observation.

When extracting reusable product methods, start from the user's explicit observations and annotated screenshots. Build a trace from `user observation → visible evidence → transferable mechanism`. Web research may verify or bound that method, but it must not replace the user's chosen emphasis with a more generic framework. If a proposed visual method lacks that trace, omit it from the card series or keep it as a clearly labeled secondary synthesis in Markdown.

### 3. Research to close gaps

Search when the user asks what the product is, how a mechanism works, what the broader response is, or what their screenshots may have missed. Prefer official pages, documentation, changelogs, launch posts, and direct team explanations for product facts. Use independent sources for reception and criticism.

Answer explicit research questions inside the teardown when evidence exists. State clearly when public information is insufficient. Never invent an internal architecture from UI behavior alone.

For fast-moving products, reconcile three clocks before calling a feature current: the screenshot or user-experience date, the latest official product page, and the latest changelog or technical documentation. Record contradictions as product evidence instead of silently choosing the most convenient source.

### 4. Lock the briefing thesis

Before building individual card claims, create `briefing-thesis.json` from the user's judgments, screenshot ledger, and verified research. Use [assets/starter/briefing-thesis.json](assets/starter/briefing-thesis.json) as the contract.

The file must contain:

- one formal overall evaluation that names both the strongest product advantage and the most consequential shortcoming;
- one sentence the audience should remember;
- exactly three audience takeaways organized as `core advantage`, `borrow decision`, and `cognitive upgrade`;
- the product's most learnable design decision;
- the AI product methods worth retaining;
- what can be borrowed now and what is reference-only;
- rejected directions and unresolved questions;
- evidence IDs for every conclusion.

Do not proceed to card production until every top-level conclusion is supported, scoped, and distinct. The three takeaways are not three generic virtues: they must identify the product's core advantages, distinguish immediate borrowing from conditional reference, and state the higher-order product insight. Put a compact conclusion near the beginning of a full report, using this thesis as its source. Default to the formal report order `overall evaluation → core advantages → what we can borrow → cognitive upgrade`. Preserve these information responsibilities, but do not hard-code one visual component: the conclusion may be an editorial lead, horizontal band, asymmetric summary, or another composition that matches the current product and report rhythm. It must remain a reading guide, not a second card grid.

When the user explicitly defines a small set of product-design questions to learn from, use the optional `learnable-questions` pinned mode: show one compact learning label and exactly the user-approved questions, in parallel language, with each question mapped to a core-highlights card or chapter item. Do not repeat the overall evaluation and risk boundary in this variant; keep those judgments in the Markdown, hero, or final assessment.

### 5. Build the claim map

Before designing, write a one-line claim for each proposed card and attach only the screenshots that prove it. Combine images only when they show:

- the same feature across states;
- a confirmed sequence;
- a meaningful before/after;
- an explicit comparison.

If the relationship is not confirmed, separate the images or ask a non-blocking clarification while continuing other work.

Never overlap screenshots merely to create visual energy or fill a canvas. Screenshot overlap is allowed only when the foreground image is a confirmed child view, magnification, or state detail of the background image, and the relationship remains obvious without explanatory guesswork. Otherwise use separated zones or separate cards.

Every planned screenshot slot must contain readable product evidence. A blank, heavily redacted, or mostly letterboxed region is not evidence. Re-crop it, split one source into semantically labeled regions, replace the slot with concise explanation, or remove it; never preserve an empty frame for symmetry.

Derive the number of cards from the resulting evidence clusters, not from a fixed template and not mechanically from the number of uploaded images. Support any input count and any justified output count. Record every source image as used, intentionally excluded, or awaiting clarification.

Decide separately whether an evidence cluster belongs in a curated social card, a complete HTML walkthrough, or both. When a conclusion depends on several confirmed interface states, preserve the states as ordered walkthrough steps instead of compressing them into one collage. Use a compact matrix only when the screenshots prove independent highlights and their order is not part of the claim.

Do not promote every lifecycle step to a top-level gallery section. A top-level section should represent a durable reader question or product system and normally contain more than one meaningful card. Onboarding, first launch, permissions, import, or setup usually belong under product introduction or the system they explain. Promote a step only when it is central to the product thesis and has enough independent evidence to sustain a section.

### 6. Compile the series plan

Convert the claim map into a machine-readable `series-plan.json` before editing card HTML. For every planned card, record its claim, section, layout archetype, target canvas, source images, evidence roles, crop coordinates, required complete UI elements, crop-review status, and output channel. Use [assets/starter/series-plan.json](assets/starter/series-plan.json) as the starting structure.

Treat the series plan as the missing contract between research and layout:

- one source image may produce an overview, a detail crop, and an archival original;
- one evidence cluster may produce multiple cards when readability requires it;
- several screenshots may share one card only when the relationship test passes;
- a source may be excluded from social cards while remaining available in the Notion archive.

For a Publish-mode `question-walkthrough`, also record each product question, its direct answer, mechanism, boundary, transferable lesson, and ordered steps under `galleryPresentation.chapters`. Each step needs one screenshot, one screen-specific explanation, a relationship label, source type, required complete UI elements, and annotation treatment. Keep `cardIds` for any curated social summary; do not make the social-card count determine the Web walkthrough. Follow [narrative-walkthrough.md](references/narrative-walkthrough.md).

Choose a layout by claim, evidence geometry, and content density, not by upload count or aspect ratio alone. Use `desktop-overview-detail` or `desktop-long-sequence` for dense Mac captures instead of shrinking a full screen into a phone-shaped panel. Do not default a shallow desktop crop to a tall 3:4 canvas. If the meaningful composition ends above roughly 75% of the card and the remaining area has no editorial job, switch to a wide canvas or recompose the card before export.

#### Desktop compatibility branch — keep the same teardown framework

Use this branch when desktop, Mac, or Web workspace screenshots carry most of the product evidence. This is a presentation-layer switch inside the existing workflow, not a separate skill, narrative, or research method. Keep the same evidence ledger, claim map, four-part architecture, cover viewpoints, privacy checks, and source traceability.

- Classify each desktop source as `workspace master`, `overview`, `detail crop`, or `long sequence`; do not treat one full-screen capture as all four.
- Prefer 4:3, 16:10, or other wide body cards when the spatial relationship between panes, navigation, content, and controls proves the claim. Keep 3:4 for social covers or genuinely vertical stories, not by habit.
- Give hero and overview evidence a deliberate physical device treatment. A complete Mac or desktop workspace used as a cover/hero normally needs a resolved `macbook-shell` or `monitor-shell` with bezel, camera detail, base/stand, screen mask, and ambient shadow; browser chrome alone does not count as a physical shell. Use lighter browser frames or direct crops for detail evidence so UI remains readable.
- In the public Web report, pair every Product introduction, Core highlights, and AI product methods evidence group with a sibling interpretation zone. Preserve responsive reading order and clickable full-size exports. Use a compact thumbnail wall only in an explicitly requested internal review mode.
- For mixed mobile and desktop inputs, select the presentation branch card by card. Do not force every surface into one device shell or one grid geometry.

### 7. Build the narrative architecture

Use this default sequence as a starting point, not a rigid quota:

1. **Cover:** create curiosity and communicate the reading benefit.
2. **Product introduction:** answer what it is, what problem it addresses, and why it matters.
3. **Core highlights:** show user-visible strengths with real interface evidence.
4. **AI product methods:** abstract transferable mechanisms without repeating the highlight cards.

Treat this as the social-card narrative, where the chosen cover remains first. For the public HTML report, let readers enter through the report hero and conclusion, then read Product introduction, Core highlights, and AI product methods before seeing the cover decision board. Keep the cover group first only in an explicitly active internal cover-review state.

For **Product introduction**, default to one primary official or user-evidence image paired with a short formal description synthesized from first-party sources. Read the official repository README or description, product documentation overview, and a how-it-works or quickstart page before writing. State what the product is, who it serves, what job it coordinates, and where execution occurs. Cite the first-party links in the introduction. Add a second image only when it proves a distinct essential surface and omitting it would make the product definition misleading; do not turn the introduction into a feature gallery.

Keep Markdown comprehensive enough to preserve the research. Keep cards curated enough to work without zooming. When important reasoning does not fit a highlight card, add a separate deep-dive card instead of shrinking the type.

Place a compact public-reception synthesis inside **Product introduction** when it helps readers calibrate the product promise against real use. Create a separate reception chapter only when the volume or diversity of evidence sustains an independent reader question.

For **Core highlights**, choose the narrative form from the evidence. Use a matrix for independent, scannable strengths. Use a question-led walkthrough when the reader must follow a mechanism across several screens. In the latter, ask the product question, answer it immediately, walk through the confirmed interface path, then state the mechanism, user value, evidence boundary, and transferable lesson. The question organizes the research; it does not license speculation about invisible architecture.

### 8. Storyboard before full production

For every card, define:

- section and sequence number;
- one headline claim;
- evidence role of every screenshot;
- intended crop or full-frame treatment;
- one transferable conclusion, if appropriate;
- expected canvas ratio.

For any card that uses more than one screenshot, also write the relationship in one sentence and specify whether the composition is separated, sequential, or a justified overview-detail overlap.

Render exactly four cover viewpoints by default:

1. premium product poster;
2. AI product manager teardown;
3. AI product deep teardown;
4. one evidence-led free interpretation based on the product's most distinctive mechanism.

These are the gallery categories. Questions, numbers, mechanism hooks, and pain points are optional copy devices inside a viewpoint, not cover-category names. Do not label default candidates as “反常识问题”, “六个设计方法”, “协作痛点”, or “持续生活机制”. Preserve any cover the user has already approved and add or replace alternatives only within the four-viewpoint contract unless the user asks otherwise.

Treat cover format and cover viewpoint as separate dimensions. The four viewpoint candidates are normally vertical social covers. A requested Notion banner is a horizontal platform variant, produced after the vertical system stabilizes but displayed in the same `00 封面候选` gallery group with labels such as `竖屏封面 · 社交分发` and `横屏封面 · Notion 归档`.

Declare the cover decision board in `galleryPresentation.cover`: set `placement` to `after-chapters` for Publish mode, then record one lead card ID, alternative IDs, the Notion card ID, and a 1.3–1.6 lead-scale range. Use `before-chapters` only while an internal review is actively deciding the cover. Gallery CSS is not sufficient evidence that the order or ratio is correct; the post-render critique must measure the rendered DOM.

When the interior-card direction is still uncertain, render one evidence-heavy card and one method card before producing the whole set. Apply feedback to the system, then batch-render every card justified by the storyboard.

### 9. Produce with source fidelity

Use real screenshots as pixels. Do not ask an image model to redraw UI or text. Preserve aspect ratio and use the canvas, crop, or layout to resolve fit problems. Add device frames only when they improve orientation and presentation. Match the product surface: a mobile hero may use a polished phone shell, while a desktop hero or complete workspace uses a laptop or monitor shell with comparable visual finish. A browser-window treatment is valid for detailed desktop evidence but does not satisfy a `hero-device` physical-shell requirement. Record `deviceTreatment` in the plan and mirror it as `data-device-treatment` on the exportable card. Reserve heavier device shells for hero and overview evidence; use lighter window frames or direct crops when a detail must stay readable.

Keep an untouched master, a traceable derived asset, and a public composition as separate layers. Private paths, passwords or API keys, real memory content, contacts, conversations, and researcher annotations must be cropped, covered, or redacted in derived assets before they enter public cards. Never edit the master and never let analyst markup masquerade as native UI.

Let the claim choose the visual form. Use screenshots when visible UI is the evidence; use concise type, quotes, numbers, contrasts, or a light editorial diagram when the card synthesizes research. Do not force every card into the same screenshot slot, equal-column grid, table, or number of boxes. A text-led card is valid when it explains the claim more clearly and its sources remain traceable in the research asset.

For a product introduction or an especially important feature, consider an internet product-review split: place one complete, readable interface view on the left and a concise product judgment on the right. Use one lead conclusion, no more than three or four priority points, and one takeaway. Let the text interpret the product decision and user value instead of transcribing every visible control. Use this selectively rather than turning the whole series into a meeting-deck template.

Privacy treatment must trigger a second composition decision. If redaction removes the useful pixels or creates a large empty panel, do not ship that frame: select a tighter safe crop, show two non-overlapping regions from the same confirmed feature, substitute a text explanation, or exclude the image.

Short copy must not be inflated into tall equal-height cards. After layout, compare each container's text footprint with its visual footprint. When one or two short lines occupy less than roughly half of a repeated box and the unused area has no editorial role, collapse the container to content height, replace the boxes with a divider list or conclusion band, or change the canvas. Never mistake a bordered empty field for intentional negative space.

Every crop must pass three reviews. Before cropping, list the complete semantic unit and every `requiredElement` that must remain visible, including headings, labels, icons, controls, explanatory text, state, and result when they prove the claim. After cropping or redaction, inspect the derived asset alone at full resolution and check all four edges; reject clipped first or last glyphs, partial icons, cut toggles, broken containers, or missing context. After composition, inspect the final card again because CSS can crop a derived asset a second time. Use `object-fit: contain` for evidence by default; use `cover` only after a crop-safe final-composition review. Record `cropReview: "passed"` only after these checks.

If researcher annotation or private content overlaps native UI, never hide it with a broad rectangle that damages the interface. Use a precise mask that stops before native elements, choose a crop that excludes the whole affected subcomponent, select another safe region, or omit the image. A half-visible icon or control is always a failed crop.

For an HTML workflow, start from [assets/starter/evidence-ledger.md](assets/starter/evidence-ledger.md), [assets/starter/briefing-thesis.json](assets/starter/briefing-thesis.json), [assets/starter/series-plan.json](assets/starter/series-plan.json), [assets/starter/cards.html](assets/starter/cards.html), [assets/starter/gallery.html](assets/starter/gallery.html), [assets/starter/visual-critique.json](assets/starter/visual-critique.json), and [assets/starter/manifest.json](assets/starter/manifest.json). Copy them into the project before editing. The starter includes mobile, desktop, long-capture, mixed-device, and deep-dive archetypes plus the four default cover viewpoints. Duplicate, remove, or replace interior card elements according to the series plan. Mark each exportable card with `data-export-card`, `data-filename`, `data-layout`, and `data-surface`. Render with [scripts/render_cards.mjs](scripts/render_cards.mjs), which discovers any number and mixture of card dimensions, validates them against the series plan, requires a locked briefing thesis and crop-completeness evidence in non-template projects, and generates gallery data from actual exports.

Initialize and validate projects through [scripts/teardown.mjs](scripts/teardown.mjs). Run `node scripts/teardown.mjs lint <project>` after locking the thesis and compiling the series plan, again before rendering, and again before handoff. Treat Schema, cross-file, missing-image, source-dimension, crop-bound, and high-risk-master failures as blocking. Treat pixel heuristics as review suspects that require full-resolution inspection. Register observation, Web, and document evidence under `evidenceRegistry` so the claim–evidence report can distinguish unregistered IDs from visual sources.

Before writing CSS, assign every card a `visualRole`, `focalElement`, `evidenceDensity`, `composition`, and `rhythmRole` in `series-plan.json`, then mirror them onto the exportable element as `data-visual-role`, `data-focal-element`, `data-evidence-density`, `data-composition`, and `data-rhythm-role`. For device-led cards also declare and mirror `deviceTreatment`. The renderer must reject non-template cards that omit or mismatch these decisions, and must reject `hero-device` cards without a physical shell. Select one visual protagonist per card. Supporting screenshots may orient, magnify, or contrast; they may not compete equally for attention.

### 10. Review at two scales

Inspect each export at full resolution for fidelity, overlaps, and evidence accuracy. Then inspect both the public report and an optional compact review view at thumbnail scale for headline legibility, section identity, rhythm, and cover click appeal.

Separate the two Web modes:

- **Publish mode — default:** build a chaptered report. Keep evidence large enough to recognize without opening the export and place interpretation beside the evidence it explains. Product introduction normally uses one primary official or real-product image beside a formal first-party-sourced overview. Core highlights use either an evidence matrix for independent strengths or a question-led continuous walkthrough for a cross-screen mechanism. Methods use a compact matrix beside `design problem → mechanism → reuse condition` interpretation.
- **Review mode — optional:** use a compact six- or seven-column comparison wall on a wide desktop so an editor can inspect candidates and series rhythm. Make every thumbnail open the full export. Do not hand this mode to the user as the finished public report.

In Publish mode, place the completed cover decision board after all narrative chapters, as an editorial appendix. In Review mode, it may appear before the chapters only while cover choice is still the active task. Do not let a large candidate board delay the product definition and core argument in the final report.

In the cover group, emphasize one current vertical candidate at only about 1.3–1.6× the width of the alternative vertical covers; keep the other vertical candidates plus the Notion banner as smaller adjacent previews. Do not let the primary cover occupy a dominant half-page column. Emit semantic DOM roles (`data-cover-board`, `data-cover-role="primary|alternative|notion"`) so the geometry audit can enforce this instead of relying on visual intention.

Lay out cover review as two semantic zones on desktop: one top-aligned row for the four vertical social candidates and one independent sibling zone for the horizontal Notion cover. Do not use masonry, primary-card row spanning, or automatic dense filling; mixed ratios should remain visually classified instead of being fitted into accidental gaps.

When a previous teardown gallery is supplied as a reference, extract only its presentation logic: evidence grouping, image-to-copy responsibility, relative scale, section rhythm, and responsive collapse. Do not copy its colors, exact CSS values, English labels, section count, card count, prose structure, or brand motifs. Recompose each chapter for the current product's evidence geometry and narrative job. A Web gallery should use semantic sections, responsive grids, clickable full-size exports, and copy in a separate layout zone; never bake the gallery explanation into card pixels or overlay prose on evidence thumbnails.

In Publish mode, chapter interpretation is required for Product introduction, Core highlights, and AI product methods. The evidence group shows `what is visible`; the adjacent copy explains `what this system means`, `why it matters`, and—when relevant—`what can transfer`. Adapt the evidence layout to the chapter rather than forcing one pattern: use a focused split or matrix for independent claims, and use `question-walkthrough` when several complete screens jointly explain one mechanism. Preserve one Web grammar across variants through spacing, typography, divider treatment, and responsive behavior.

Store this contract in `series-plan.json` under `galleryPresentation`. Set `mode` to `publish` by default and give each non-cover chapter a layout plus an interpretation object. The renderer must reject Publish mode when a chapter has no interpretation, when an interpretation item references no card, or when the included cards are not covered by the chapter copy. Allow `copyPolicy: "card-only"` only with a non-empty public-facing reason and only for a chapter whose cards are genuinely self-explanatory.

After the user approves a lead cover, show it as the single large candidate and place surviving alternatives beside it as smaller previews. Remove explicitly rejected directions from the review gallery instead of leaving them visible as low-priority clutter; keep their source files unless deletion is requested.

For a dedicated product-introduction gallery chapter, default to one primary official or real-product image beside a concise formal overview sourced from first-party material. Keep it large enough to recognize without opening. Use a compact stack only when a second image proves a distinct essential surface and the product definition would otherwise be incomplete.

When an exceptional introduction uses two or more cards, give each materially different reader question a corresponding interpretation block in the sibling copy column. Align the blocks by reading order and subject, keep them shorter than the card itself, and reject a composition where one overview ends beside the first card while the remaining cards face a large, unassigned blank field. Merge the copy only when it genuinely explains every stacked card as one inseparable product argument.

For a core-highlights chapter with several independent finished cards, use a compact evidence matrix beside concise `what + why` interpretation when that keeps every interface recognizable. When those screens instead form a product path, replace the matrix with a question-led walkthrough: keep one full interface per step, state what changes on that screen, and finish with mechanism and boundary. Never use a collage as a substitute for explaining the path.

Balance the split by evidence density rather than giving image and prose equal width. If the card matrix becomes unreadable while the adjacent interpretation dominates, enlarge the evidence column first and reduce the right-side headline, body, spacing, or prose length before adding more canvas. Treat a layout with visually tiny cards and presentation-scale prose as a failed review state. The right side should interpret the cards, not visually overpower them.

An AI-product-methods chapter may follow the same evidence-plus-interpretation grammar, but it must move up one abstraction level. Use a compact `2 × 2` evidence matrix when four method cards are present, then explain each item as `design problem → transferable mechanism → reuse condition`. Make the visual kinship with the highlights chapter obvious while changing the intellectual job: highlights explain why this product works; methods explain what another AI product can reuse and under which conditions. Do not restate product highlights as methods; end with a concise system model or formula only when every term is supported by the preceding evidence.

At full resolution, reject any image panel that reads as empty, any crop with incomplete edge content, and any screenshot overlap whose semantic relationship cannot be stated immediately. Inspect both the standalone derived crop and the final composed card. The renderer blocks undocumented screenshot overlaps and unreviewed crops; use `data-image-overlap-reason` only for a genuinely confirmed overview-detail relationship, never as a bypass.

Also inspect vertical utilization. Large intentional negative space is allowed only when it clearly supports hierarchy or a deliberate poster concept. If a body card simply stops early and leaves an unassigned bottom field, treat that as a canvas-selection failure: shorten the canvas, switch to a wide archetype, or redistribute evidence and explanation. Do not add empty cards, blank screenshot frames, or generic filler copy to occupy the space.

Treat every gallery-side note as public product writing unless the user explicitly asks for an internal review mode. Do not expose production or evidence-management language such as `画布短注`, `评审说明`, `这张图证明`, `值得看`, `证据角色`, or `布局原因`. Write from the reader's perspective in natural product language: explain what the product feels like, what the user can do, and why it matters. Use a meaningful mini-headline and two or three short sentences; avoid a generic bullet checklist when a small paragraph block reads more naturally.

For desktop Agents, also audit the control plane when the evidence permits: permission before action, visibility during action, undo after action, recovery to a safe state, and real cost observability. Treat a single confirmation dialog as insufficient proof of user control.

For companion Agents, audit six separate evidence lenses when the evidence permits: continuous life, shared experience, character constitution, relationship ledger, asynchronous return, and operational continuity. Do not collapse them into one “拟人化” judgment. If live testing is authorized, record meaningful failure behavior as carefully as successful interaction; a model or balance error can directly break the claimed relationship loop.

Treat feedback as a reusable rule when it concerns relationships, geometry, hierarchy, or external-facing language. Treat one-off copy preferences as local edits.

After rendering, run [scripts/visual_critique.mjs](scripts/visual_critique.mjs) against the card page and the public report. Use its geometry and repetition findings as prompts for an actual visual inspection, then write `visual-critique.json` with a verdict for every card and the report. A numeric pass is not approval: inspect the rendered screenshot and record concrete findings about focal hierarchy, evidence legibility, unused space, repeated composition, title-image competition, device treatment, chapter-copy coverage, and report readiness. In Publish mode, treat missing chapter interpretation, unreadably small evidence, or a large unassigned blank region as `must-fix`. Fix all `must-fix` items, render again, and rerun both the critique and the full-resolution/contact-sheet review. Do not hand off a full visual teardown while `mustFixCount` is greater than zero.

Run `node scripts/teardown.mjs review <project>` to refresh the coverage, screenshot, and geometry reports together. The command never marks `visual-critique.json` approved; complete the human verdict after inspecting the exports.

### 11. Hand off the editable system

Deliver links to:

- final Markdown;
- final images;
- public HTML teardown report and, when useful, its optional internal review mode;
- editable card source;
- rendering script or command;
- research sources when web research was used.
- briefing thesis and visual critique report for a full visual teardown.
- claim–evidence coverage and screenshot audit reports for a full visual teardown.

Call out unresolved questions instead of silently encoding them as universal rules.

## Maintain decision discipline

Label new rules internally as:

- **Validated:** confirmed through output review or direct user feedback.
- **Heuristic:** usually useful but dependent on content.
- **Open:** not yet validated; test before standardizing.

Never include these internal labels, production instructions, option names, or phrases such as “等比呈现、不拉伸、不重绘” inside public-facing cards.
