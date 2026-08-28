# Series and Canvas Framework

## Contents

1. Narrative layers
2. Card anatomy
3. Concise and deep-dive cards
4. Cover strategy
5. Canvas geometry
6. Review gallery
7. Dynamic layout planning
8. Project scaffold

## 1. Narrative layers

Use four sections as the default publishing architecture:

1. **Cover** — one card that creates curiosity and states the payoff.
2. **Product introduction** — enough cards to explain what it is, what problem it addresses, why it matters, and—when useful—how public experience confirms or challenges that promise.
3. **Core highlights** — evidence-led cards that explain what the user experiences and why it works.
4. **AI product methods** — mechanism-led cards that explain how the design works and what another product can reuse.

This order describes the exported social series. In the public HTML report, the report hero already performs the cover's entry job, so render Product introduction, Core highlights, and AI product methods first and place the cover candidate board at the end as an editorial appendix. Put candidates first only during an explicitly active internal cover review.

The pinned reading guide may use the default thesis summary or the explicit `learnable-questions` variant. In the latter, show one compact learning promise and three parallel questions supplied by the user; do not repeat the thesis as a second summary block.

Do not force a fixed card count. Remove weak cards before adding filler. The highlight section and method section may discuss the same area only when they answer different questions.

Keep top-level sections at the level of durable reader questions or product systems. A single journey step such as first launch, permission request, import, or setup should normally be nested under Product introduction or another relevant section. It becomes a top-level section only when it is central to the product thesis and supported by enough cards to create a real chapter.

Treat card count as an output of evidence clustering:

- inventory every uploaded image;
- group only screenshots that support one confirmed claim;
- create one or more cards per evidence cluster according to readability;
- mark unused inputs with a reason;
- allow the final series to contain any justified number of cards.

Do not create one card per screenshot by default. Do not cap the series because the starter contains only four archetypes.

## 2. Card anatomy

A finished card should normally contain:

- brand or product identifier;
- large, legible section label plus section sequence number;
- one headline claim;
- a short explanatory line;
- one dominant evidence composition;
- optional insight strip or transferable conclusion;
- overall series page number.

Make the section label part of the card, not only the gallery caption. A single card shared out of sequence must still identify its role.

## 3. Concise and deep-dive cards

Use two visual depths instead of forcing all research into one density.

### Concise evidence card

- Explain one judgment.
- Keep text minimal.
- Make a real product screenshot the visual anchor.
- Optimize for presentation, fast reading, and social distribution.

### Deep-dive method card

- Use a core judgment, mechanism structure, real evidence, and transferable conclusion.
- Carry roughly three to six explanation points if they remain readable on a phone.
- Split into another card before shrinking into a text wall.

Markdown remains the complete knowledge substrate. Cards are curated visual entrances, not a graphical copy of the entire Markdown.

### Editorial synthesis card

- Use for public reception, user-type differences, market comparisons, or conclusions assembled from several non-visual sources.
- Choose the lightest form that makes the point clear: a dominant sentence, short paired tensions, quotes, numbers, a spectrum, or an asymmetric editorial composition.
- Do not add a screenshot merely to satisfy a template, and do not default to equal columns, dense tables, or repeated boxes.
- Keep the supporting links and sampling boundary in the research asset even when the card itself stays concise.

### Product briefing split

- Use selectively for the product introduction or a decisive feature that benefits from the familiar internet product-manager/design-review rhythm.
- Give roughly 55–65% of the canvas to one complete, readable product view and the remaining space to interpretation.
- On the text side, use one lead conclusion, up to three or four prioritized points, and one final judgment. Prefer dividers and hierarchy over a stack of identical cards.
- Explain what the interface means for the user and the product strategy; do not enumerate every visible control or reproduce dense meeting notes.
- Keep screenshots and text in separate zones. Add an arrow or marker only when it points to a precise, verified UI element and materially improves comprehension.

## 4. Cover strategy

Optimize the cover for product recognition and a clear reading promise first, then refine aesthetics. For a full public-facing teardown, generate exactly four viewpoints by default:

1. **Premium product poster:** product recognition and editorial quality.
2. **AI product manager teardown:** product decisions, system design, user value, and tradeoffs.
3. **AI product deep teardown:** the mechanism, evidence chain, or long-term product logic.
4. **Evidence-led free interpretation:** one distinctive angle chosen from the actual product evidence.

Questions, numbered lists, mechanism mysteries, pain points, and emotional hooks may shape the headline inside one of these viewpoints. They are not the gallery category names. Do not default to labels such as “反常识问题”, “六个设计方法”, “协作痛点”, or “持续生活机制”.

Place the product keyword early. Make the reading benefit concrete. Use a real product visual or recognizable interface as evidence, not decoration. Review covers at feed thumbnail size before choosing.

Make the four viewpoints structurally distinct. Changing only a subtitle, accent color, or one word does not constitute a new viewpoint. Preserve approved covers while updating the remaining viewpoints.

If a Notion banner is requested, produce it as a separate horizontal asset after the four vertical viewpoints stabilize, but present it inside the same `00 封面候选` review-gallery group. Label format explicitly so reviewers can distinguish `竖屏封面` from `横屏封面 · Notion`; do not create a numbered narrative chapter called `Notion 封面`.

On a desktop Web gallery, make that group a cover decision board rather than a masonry grid. Put the four vertical viewpoints in one top-aligned social-cover row, with the current lead at roughly 1.3–1.6× an alternative's width. Put the Notion banner in an independent sibling zone with its own concise format label. Do not let the lead cover span rows, and do not use dense auto-placement to fit the banner under it.

Make this executable through `galleryPresentation.cover`, not just CSS:

```json
{
  "cover": {
    "layout": "decision-board",
    "placement": "after-chapters",
    "leadCardId": "cover-a",
    "alternativeCardIds": ["cover-b", "cover-c", "cover-d"],
    "notionCardId": "notion-cover",
    "leadScale": { "min": 1.3, "max": 1.6 },
    "maxBoardViewportRatio": 0.9
  }
}
```

Emit `data-cover-board` plus `data-cover-role="primary|alternative|notion"` in the gallery. Measure the final DOM at the review viewport; fail delivery when the lead scale, top alignment, or board footprint falls outside the declared contract.

Treat `placement` as part of the same contract. Require `after-chapters` in Publish mode. Allow `before-chapters` only when Review mode is actively being used to compare and select covers; once the decision is made, move the board to the end without changing its internal candidate layout.

## 5. Canvas geometry

- Mobile social card: default 1080 × 1440 px.
- Notion cover: default 1500 × 600 px with key content centered in an approximate 1170 × 230 px safe region.
- Desktop evidence card: choose a ratio that preserves UI readability; 16:10 and wide cards are common starting points.
- Gallery: allow mixed ratios and card spans instead of forcing identical geometry.

Keep device screenshots, titles, conclusion strips, and section badges in separate spatial zones. Prefer additional whitespace or a different canvas over overlap.

Match canvas ratio to evidence density as well as source ratio. After the first render, locate the bottom edge of the last meaningful content block. If the composition ends above roughly 75% of a body card and the remaining space has no deliberate editorial function, the ratio is wrong or the composition is unfinished. Switch from 3:4 to a wide card, tighten the vertical canvas, or redistribute real evidence and explanation. Never fill the gap with empty screenshot panels or generic text.

Also inspect space inside components. Equal-height cards are not automatically balanced: when short labels and one-sentence explanations occupy less than roughly half of each box, replace the row with content-height dividers or a conclusion strip. Count empty container area as unused space even when it has a border, background color, or rounded corners.

## 6. Public report and internal review mode

Build the public HTML report and the internal comparison wall as two modes with different jobs.

- **Publish mode is the default deliverable.** It is a chaptered reading surface for users, stakeholders, or Notion archiving. Evidence must be recognizable without opening every image, and each core chapter must contain a sibling interpretation zone.
- **Review mode is optional.** It is an internal decision surface for comparing candidates, checking series rhythm, and opening full exports. It may use compact thumbnails and omit chapter prose.

Never ship Review mode as the finished report merely because all exported images are present.

Treat the starter as a semantic scaffold, not a visual theme. Preserve section roles, evidence-to-copy mapping, accessibility, and responsive behavior, but redesign color, typography, summary composition, borders, density, and decorative language for the current product. Do not force the starter's pinned-summary geometry or any previous product's brand skin onto a new report.

If another teardown gallery is used as a reference, translate its information architecture rather than its skin. Extract roles such as primary evidence, supporting evidence, chapter interpretation, and full-size inspection. Rebuild the grid, ratios, copy, color, typography, and breakpoints for the current source set. Similar responsibilities are desirable; copied CSS, copied section counts, copied labels, and copied brand motifs are not.

- Group cards by narrative section.
- Show section descriptions and human-readable captions outside the cards.
- In Publish mode, use section-specific evidence-plus-interpretation layouts. In Review mode, default to a compact six- or seven-column thumbnail wall on a wide desktop; a wide card may span two columns but should not automatically consume half the viewport.
- Collapse Publish mode to evidence-first, interpretation-second reading order. Collapse Review mode to four, two, and one column as space narrows.
- Keep captions compact; do not enlarge surrounding Web text to compensate for unreadable evidence.
- Put all cover assets in one separate group and preserve explicitly approved versions. Show one current primary vertical cover at only about 1.3–1.6× the width of an alternative vertical cover; arrange the remaining vertical candidates and the Notion banner as smaller adjacent previews. The primary cover should establish priority without becoming a half-page billboard. Within the group, distinguish vertical social candidates from the horizontal Notion banner by visible format labels.
- In Publish mode, render the cover group after every public narrative chapter. Treat it as a decision archive, not the report's opening chapter; the report hero and pinned conclusion already provide entry and orientation.
- On wide screens, implement that cover group as two top-aligned semantic zones: a single row of four vertical candidates and a sibling Notion archive zone. Avoid masonry, row spanning, and dense gap-filling because mixed ratios otherwise create a visually accidental hierarchy.
- Populate the gallery from the actual exported-card metadata so it expands and contracts with the series.
- For Product introduction in Publish mode, use one primary official or real-product image beside a formal first-party-sourced overview by default. The overview must answer `what it is`, `who it serves`, `what problem it addresses`, `where execution occurs`, and `why it matters`, with first-party links visible beside the copy. Use a compact two-image stack only when the second image proves a distinct essential surface and omitting it would misstate the product. Keep the copy outside exported card pixels, reduce its type scale below card headlines, and avoid repeating the card word for word.
- If an exceptional two-image introduction answers different reader questions, pair each image with a separate, ordered interpretation block in the right column. Keep each block aligned with its evidence closely enough that the relationship is obvious, and treat a large blank region opposite meaningful evidence as an unfinished layout rather than intentional negative space.
- When an individual item benefits from extra reader context, place a short public-facing annotation beside the card in otherwise unused report space. Keep it outside exported card pixels. Give it a meaningful mini-headline and two or three natural sentences about the experience, capability, or value. Unless the user explicitly requests an internal review mode, never label it `画布短注`, `REVIEW NOTE`, `评审说明`, or use phrases such as `这张图证明`, `值得看`, `证据角色`, or `布局原因`. Do not turn the report margin into a second article.
- In Publish mode, keep the chapter interpretation rail in a sibling Web layout region rather than overlaying it on evidence. Let cards answer `what is visible`; let the rail answer `what it means` and `why it matters`. Change the evidence composition according to the chapter's actual count and geometry: single card + explanation, asymmetric mixed-ratio pair, four-card mosaic, or five/six-card matrix are all valid. Do not reuse a previous product's counts as a template quota.
- For Core highlights, choose between two evidence grammars. Use a matrix when cards prove independent strengths and map each one to concise `what + why` interpretation. Use `question-walkthrough` when several screens jointly explain one product mechanism; then present one question, a direct answer, ordered full-interface steps, the mechanism, and its evidence boundary. Follow [narrative-walkthrough.md](narrative-walkthrough.md).
- For AI product methods, map every card to `design problem → transferable mechanism → reuse condition`. Prefer a two-column matrix for three or four landscape cards and keep the interpretation visibly secondary to the evidence.
- Reject a Publish composition where body cards fall below roughly 280 px wide for a dense landscape UI card, an introduction evidence column falls below roughly 360 px, a text rail visually dominates the evidence, or a meaningful card faces a large unassigned blank region.
- Treat Web behavior as part of the design. Use semantic sections, clickable thumbnails, stable reading order, and responsive collapse. At narrow widths, stack evidence before interpretation unless the user explicitly needs the conclusion first.

### Publish-mode data contract

Store the Web composition in `series-plan.json`:

```json
{
  "galleryPresentation": {
    "mode": "publish",
    "chapters": {
      "01": {
        "layout": "intro-split",
        "eyebrow": "PRODUCT OVERVIEW",
        "headline": "One product-level judgment",
        "summary": ["Two concise public paragraphs"],
        "items": [
          {
            "cardIds": ["card-intro"],
            "title": "Reader-facing mini-headline",
            "what": "What the interface enables",
            "why": "Why that product decision matters"
          }
        ],
        "closing": "One final judgment"
      }
    }
  }
}
```

Use `intro-split`, `highlight-split`, `question-walkthrough`, `method-split`, or a justified responsive variant. In Publish mode, require one chapter entry for every non-cover gallery group. Every included card ID must appear in at least one interpretation item unless the chapter declares `copyPolicy: "card-only"` with a non-empty public-facing reason. For `question-walkthrough`, validate ordered `steps` separately from `cardIds`; the former are the complete Web explanation and the latter may be curated social summaries.

Always perform a contact-sheet review. Check whether titles, section identities, and visual rhythm still work when the cards are small.

## 7. Dynamic layout planning

Compile a `series-plan.json` before editing card HTML. The plan selects the layout and target canvas for each evidence cluster. It may produce any number of cards, including multiple derived cards from one long desktop source.

Use the layout archetypes defined in [series-plan.md](series-plan.md). Keep the card ID, filename, layout, surface, and canvas synchronized between the plan and the HTML data attributes. Let the renderer validate this contract and let the gallery use actual exported dimensions to determine card spans.

## 8. Project scaffold

Keep the project editable and auditable:

```text
product-teardown/
├── teardown.md
├── research-sources.md
├── evidence-ledger.md
├── series-plan.json
├── source/
│   └── original-screenshots.*
├── cards/
│   ├── cards.html
│   ├── manifest.json
│   └── render-cards.mjs
├── images/
│   └── final-exports.png
└── gallery.html
```

Use one HTML source for the card system when practical, a dynamic card selector or manifest overrides, a deterministic renderer, and a separate public HTML report with an optional Review mode. Copy the starter assets bundled with this skill and replace placeholders rather than editing them in place. Mark each card with `data-export-card`, `data-filename`, and gallery metadata; use optional `data-review-note-title` plus pipe-separated `data-review-note` text for concise public-facing item annotations. The renderer must discover the full set rather than rely on a fixed list.
