# Quality Gates

Run every relevant gate before handoff.

## Research

- [ ] `node scripts/teardown.mjs lint <project>` completed with zero `must-fix` findings.
- [ ] `claim-evidence-report.json` covers executive conclusions, methods, visual cards, and public chapter interpretation.
- [ ] Every evidence ID resolves to `sourceInventory`, `evidenceRegistry`, or a documented evidence-ledger entry.
- [ ] Coverage hotspots where one source supports five or more claims were manually checked for overreach.
- [ ] Current or unstable claims were checked online.
- [ ] Product facts rely primarily on official or direct sources.
- [ ] Reception claims use independent evidence and avoid vague “全网” language.
- [ ] User judgments remain distinguishable from facts.
- [ ] Explicit user questions were answered or marked unresolved.
- [ ] Inferences about internal systems are labeled as inferences.
- [ ] Screenshot/experience date, current product page, and changelog were reconciled for version-sensitive claims.
- [ ] Marketing promises, UI copy, technical documentation, and release notes were not merged into one undated claim.

## Narrative

- [ ] `briefing-thesis.json` exists for a full teardown and was completed before individual card production.
- [ ] The executive thesis contains one memorable sentence and exactly three non-overlapping audience takeaways.
- [ ] The most learnable decision, transferable AI product methods, borrow-now items, and reference-only items all cite evidence IDs.
- [ ] Rejected directions and unresolved questions are recorded so they do not silently reappear as cards.
- [ ] The report surfaces a concise conclusion near the beginning without turning it into another equal-card grid; its visual form was art-directed for the current product rather than copied from the starter.
- [ ] If `galleryPresentation.pinned.mode` is `learnable-questions`, the pinned area shows exactly the approved learning questions, keeps them parallel, and maps each one to a core-highlights card or chapter item without duplicating the formal thesis.
- [ ] `series-plan.json` declares `galleryPresentation.mode`; a public deliverable defaults to `publish`, not the compact internal review wall.
- [ ] `galleryPresentation.cover.placement` is `after-chapters` in Publish mode; `before-chapters` is used only for an active internal cover-selection review.
- [ ] In Publish mode, Product introduction, Core highlights, and AI product methods each have a sibling interpretation zone with a reader-facing headline and card-level coverage.
- [ ] Product introduction answers what the product is, who it serves, what problem it addresses, and why it matters.
- [ ] Product introduction uses one primary official or real-product image by default; any second image proves a distinct essential surface whose omission would misstate the product.
- [ ] Product introduction copy was synthesized from the official repository or product page plus official documentation, uses a formal product-definition register, and displays first-party source links.
- [ ] Every highlight interpretation explains both what the highlight is and why it matters; every method interpretation explains design problem, transferable mechanism, and reuse condition.
- [ ] A cross-screen product mechanism uses `question-walkthrough` instead of a compact matrix when sequence or state relationships are necessary to understand the claim.
- [ ] Every question-led walkthrough contains a concrete question, direct answer, mechanism, evidence boundary, and transferable lesson when one is justified.
- [ ] Every walkthrough step has one screen-specific title and description plus an explicit relationship such as entry, context, assignment, state change, execution, feedback, result, or boundary.
- [ ] The walkthrough distinguishes observed behavior from internal implementation; shared artifacts, shared context, memory, and backend architecture are not treated as interchangeable claims.
- [ ] Every card has one primary claim.
- [ ] Product introduction, highlights, and methods do different jobs.
- [ ] Every visual method traces to an explicit user observation and visible screenshot evidence; secondary synthesis does not displace the user's priorities.
- [ ] No card exists only to reach a target count.
- [ ] A single lifecycle step such as first launch or permission setup was not promoted to a top-level section unless it is central to the thesis and supported as a real chapter.
- [ ] A compact public-reception synthesis sits under Product introduction unless it genuinely sustains an independent chapter.
- [ ] Markdown preserves important reasoning that cards intentionally omit.
- [ ] Markdown contains no embedded images unless requested.
- [ ] `series-plan.json` exists for a visual series and every card has one primary claim.

## Screenshot evidence

- [ ] `screenshot-audit.json` exists and reports zero `must-fix` findings.
- [ ] Missing images, declared-dimension mismatches, crop-bound errors, and unsafe high-risk master references are absent.
- [ ] Sparse-image, active-edge, red-residue, redaction-dominance, aspect-mismatch, and duplicate-image suspects were inspected at full resolution.
- [ ] Pixel heuristics were not treated as proof of semantic completeness or privacy safety.
- [ ] Every image has a documented role.
- [ ] Every input image is marked used, intentionally excluded with a reason, or awaiting clarification.
- [ ] Combined screenshots have a confirmed relationship.
- [ ] Any screenshot overlap is a confirmed parent-child, magnification, or same-feature state relation and its purpose is documented.
- [ ] Upload order was not mistaken for product flow.
- [ ] No external review was visually tied to an unrelated screen.
- [ ] Original screenshots remain available.
- [ ] Crops are deliberate and traceable.
- [ ] Every crop records its original source and source-pixel rectangle.
- [ ] Every crop lists the headings, labels, icons, controls, explanatory text, state, and result that must remain complete.
- [ ] Every crop was inspected as a standalone derived asset at full resolution and marked `cropReview: "passed"` only after all four edges were checked.
- [ ] Every cropped image was inspected again in the final composition; no first/last glyph, icon, toggle, container, label, or evidence context is partial.
- [ ] Annotation/privacy masks do not cover native UI; if separation was impossible, the whole affected subcomponent or image was excluded.
- [ ] Desktop masters, overview images, and detail crops are not confused as interchangeable assets.
- [ ] Every high-risk source has a safe public derivative, recorded redactions, or an `archive-only` role.
- [ ] Passwords, keys, full local paths, real memory content, contacts, and private conversations are absent from public outputs.
- [ ] Researcher annotations are removed from product pixels or clearly restated as an external interpretation layer.
- [ ] In a walkthrough, researcher or user annotations are visibly distinguishable from native product UI and have a recorded `annotationTreatment`.
- [ ] No screenshot-shaped panel is empty, dominated by redaction, or too sparse to prove its claim at the intended size.
- [ ] Each walkthrough step uses a complete interface view by default; any crop is necessary for legibility, traceable, and independently reviewed.
- [ ] Walkthrough screenshots are ordered by a confirmed product relationship rather than upload order, and no collage makes separate steps unreadable.
- [ ] Compact evidence such as a short message or counter is placed in a content-sized panel rather than floating inside avoidable blank space.
- [ ] Every privacy-safe derived asset was rechecked for evidence usefulness after redaction.

## Visual fidelity

- [ ] No screenshot is stretched or squeezed.
- [ ] UI and text were not redrawn by a generative model.
- [ ] Device frames match screenshot geometry.
- [ ] Mobile and desktop hero screenshots receive comparable visual finish; desktop overviews use a suitable laptop, monitor, or window treatment rather than an arbitrary raw rectangle.
- [ ] Every `hero-device` card declares `deviceTreatment` in the plan and mirrors it as `data-device-treatment`; a complete desktop/Mac hero uses a physical `macbook-shell` or `monitor-shell`, not browser chrome alone.
- [ ] Heavy device shells are reserved for hero/overview use; evidence details remain large enough to read.
- [ ] Labels, arrows, and conclusion strips do not obscure evidence.
- [ ] Long screenshots use overview/detail, a sequence, or a wider canvas.
- [ ] Desktop screenshots are not placed in phone frames.
- [ ] Mixed-device cards exist only when cross-device continuity is part of the claim.
- [ ] Text is readable at intended viewing size.
- [ ] Public cards use derived assets for any crop, cover, or redaction; untouched masters remain available.
- [ ] Meaningful content does not stop above roughly 75% of a body card unless the remaining negative space has a clear editorial function.
- [ ] A wide or shallow desktop crop was not forced into 3:4 when a 4:3 or 16:10 canvas would be more legible and balanced.
- [ ] No screenshot, equal-column grid, table, or repeated box pattern was used only because the template offered it; the visual form follows the claim.
- [ ] No short statement occupies less than roughly half of a tall repeated card unless the remaining space has a deliberate editorial function; otherwise the layout uses content-height dividers or a conclusion band.
- [ ] A product-brief split uses one readable interface view, one lead conclusion, no more than three or four prioritized points, and a concise takeaway rather than a small-text meeting-notes dump.
- [ ] Every card declares one focal element; screenshot, headline, and annotation do not compete as equal visual centers.
- [ ] Every card declares evidence density, composition, visual role, and rhythm role before CSS implementation.
- [ ] The exportable HTML element mirrors the series-plan art direction in `data-visual-role`, `data-focal-element`, `data-evidence-density`, `data-composition`, and `data-rhythm-role`; the renderer reports no mismatch.
- [ ] No more than two adjacent cards repeat the same composition unless the repetition communicates an explicit comparison.
- [ ] The device shell improves recognition or hierarchy; remove it when it only shrinks evidence or adds decoration.

## Public-facing language

- [ ] Cards contain no internal production language.
- [ ] Gallery-side annotations also contain no internal production or evidence-management language unless the user explicitly requested an internal review mode.
- [ ] Every surface uses its intended register: click-oriented social cover, evidence-backed body card, formal product-review interpretation, and compact research Markdown.
- [ ] Cover hooks, rhetorical questions, or social-media slogans did not leak into formal body cards, report conclusions, chapter labels, footers, captions, or gallery interpretation.
- [ ] Formal report copy identifies the relevant product positioning, mechanism, user value, trade-off/risk, or reuse condition without forcing every item into one fixed sentence template.
- [ ] Card labels, chapter labels, footers, captions, and gallery notes use reader-facing product or competitive-analysis language rather than casual shorthand.
- [ ] Cards contain no option labels such as “方案 D” unless intentionally public.
- [ ] Phrases such as “等比呈现、不拉伸、不重绘” appear only in production notes.
- [ ] Public annotations use a reader-facing mini-headline and natural sentences, not labels such as `画布短注`, `REVIEW NOTE`, `这张图证明`, `值得看`, `证据角色`, or `布局原因`.
- [ ] Headlines explain user value or product insight, not the designer's process.
- [ ] Claims shown on a card are supported by its visible evidence.

## Series system

- [ ] Card count comes from evidence clusters and readability, not a fixed starter count.
- [ ] Each card includes a large section name and section sequence number.
- [ ] Overall page numbers are consistent.
- [ ] Cover promises match the actual series.
- [ ] Approved versions were preserved while alternatives were added.
- [ ] The default cover gallery contains exactly four viewpoints: premium product poster, AI product manager teardown, AI product deep teardown, and one evidence-led free interpretation, unless the user explicitly requested a different contract.
- [ ] Cover-category labels do not use internal click-device names such as “反常识问题”, “六个设计方法”, “协作痛点”, or “持续生活机制”.
- [ ] Notion cover was produced as a separate horizontal asset when requested, but appears inside the same `00 封面候选` gallery group as the vertical covers.
- [ ] The cover group visibly distinguishes vertical social covers from the horizontal Notion cover.
- [ ] In the public report, the cover candidate group appears after Product introduction, Core highlights, and AI product methods instead of delaying the report argument.
- [ ] On a desktop gallery, the four vertical covers share one top-aligned row and the Notion banner sits in an independent sibling zone; masonry, primary-cover row spanning, and dense gap-filling are absent.

## Technical export

- [ ] `series-plan.json`, `briefing-thesis.json`, `manifest.json`, and `visual-critique.json` pass their bundled JSON Schemas.
- [ ] The project plan uses the current Schema version, or `teardown.mjs migrate` was reviewed and applied with a backup.
- [ ] The renderer discovers every `data-export-card` element or uses an explicit override list.
- [ ] Exported dimensions match the manifest.
- [ ] Source and rendered image aspect ratios match.
- [ ] Every non-template crop has non-empty `requiredElements` and `cropReview: "passed"`; the renderer rejects missing review evidence.
- [ ] No checked element falls outside its card bounds.
- [ ] The public HTML report opens locally and images resolve.
- [ ] Gallery was reviewed at full size and thumbnail size.
- [ ] Publish mode behaves like a readable chaptered report: evidence is recognizable without opening the export, interpretation remains visually secondary, and clicking evidence provides access to the full export.
- [ ] Every walkthrough image opens at full size, preserves its source aspect ratio, and loads successfully.
- [ ] Walkthrough layouts have no horizontal overflow at desktop and mobile review widths; narrow screens keep each step's title, image, and description together in one reading column.
- [ ] Walkthrough step count follows the mechanism rather than a fixed quota, while Social cards remain a curated summary instead of replacing the complete Web path.
- [ ] Review mode, when produced, behaves like a compact comparison wall: six or seven thumbnail columns are available on a wide screen, wide cards do not default to half-screen width, and clicking a thumbnail provides access to the full export.
- [ ] The cover group has one visibly primary vertical cover at roughly 1.3–1.6× an alternative cover's width; it does not become a half-page billboard, while alternative covers and the Notion banner remain smaller adjacent previews.
- [ ] `galleryPresentation.cover` names placement, lead, alternatives, Notion banner, and scale contract; the gallery emits semantic cover roles, follows the declared order, and the geometry audit passes with no cover must-fix flags.
- [ ] Desktop compatibility changed only surface treatment, canvas selection, and Web composition; evidence collection, claim mapping, narrative architecture, and source traceability remain the same workflow.
- [ ] When another gallery informed the design, only its presentation logic was transferred; colors, labels, exact CSS values, card counts, prose structure, and brand motifs were rebuilt for the current product.
- [ ] Every chapter interpretation sits outside exported card pixels, adds meaning beyond repeating card headlines, and remains in a separate responsive Web layout zone.
- [ ] Every Product introduction, Core highlights, and AI product methods evidence group has adjacent interpretation; every materially different card or question has a corresponding copy item unless a justified `card-only` policy applies.
- [ ] Every non-cover Publish chapter is represented in `galleryPresentation.chapters`; every rendered card in that chapter is covered by at least one interpretation item or a justified `card-only` policy.
- [ ] At an approximately 1800 px viewport, dense landscape evidence cards are normally at least 280 px wide and the Product introduction evidence column is normally at least 360 px wide.
- [ ] A chapter text rail does not visually overpower its evidence matrix; reduce prose and type before shrinking cards.
- [ ] When evidence competes with interpretation, the evidence column was enlarged first and the copy title, body, spacing, or length was reduced before accepting unreadably small images.
- [ ] No meaningful card faces a large unassigned blank region in its sibling interpretation column.
- [ ] Chapter grids follow actual evidence count and geometry rather than one copied pattern; mobile reading order keeps evidence and interpretation understandable without overlap.
- [ ] Optional gallery-side public annotations contain a meaningful title and no more than two or three concise sentences; they are not baked into exported card pixels.
- [ ] Mixed-ratio gallery items receive an appropriate span without changing their aspect ratio.
- [ ] Editable sources and final exports are linked in the handoff.
- [ ] `visual-critique.json` exists for a full visual teardown, covers every rendered card plus the gallery, and reports `mustFixCount: 0` before handoff.
- [ ] Post-render critique includes both measured flags and human visual judgments about hierarchy, legibility, empty space, repetition, title-image competition, device treatment, and report readiness.

## Desktop Agent control plane

- [ ] Permission before action was checked when the Agent can act proactively.
- [ ] Execution visibility and resource scope were checked.
- [ ] Per-action undo and full recovery were checked separately.
- [ ] Virtual product metaphors were distinguished from real API or model cost controls.
- [ ] Changelog evidence was searched for failures that test permission, persistence, concurrency, and rollback.

## Companion Agent system

- [ ] Continuous life, shared experience, character constitution, relationship ledger, asynchronous return, and operational continuity were evaluated separately when relevant.
- [ ] Authored character lore was not confused with learned user memory.
- [ ] Relationship claims describe visible mechanisms; “bond,” “trust,” or emotional effect is labeled as inference unless corroborated.
- [ ] Sibling return channels share a card only when their same-goal/different-role relation is explicit, and they are shown in separate labeled zones without overlap.
- [ ] Live messaging tests used routine, non-sensitive content and did not purchase credit, expose keys, or change account security.
- [ ] Model, balance, API, network, scheduler, or background-task failures were checked for context preservation and recovery instead of being ignored as incidental errors.
