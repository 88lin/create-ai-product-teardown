# Executive Thesis and Art Direction

## Contents

1. Briefing thesis
2. Pinned conclusion
3. Art-direction decision
4. Post-render critique

## 1. Briefing thesis

Create `briefing-thesis.json` before individual card claims. Its job is to turn many user judgments and screenshots into one report-level argument.

Write one formal overall evaluation, one memorable thesis sentence, and exactly three takeaways. The overall evaluation must be balanced rather than promotional:

- **Overall judgment:** what kind of product this is and where its meaningful differentiation sits.
- **Strongest advantage:** the product mechanism that is genuinely ahead or unusually complete.
- **Most consequential shortcoming:** the weakness or dependency most likely to damage the product promise.

Organize the three takeaways as:

1. **Core advantage:** two to four product mechanisms, not a feature inventory.
2. **Borrow decision:** what can be used now versus what needs product, data, cost, brand, or operating conditions.
3. **Cognitive upgrade:** the higher-order product judgment that should survive after the audience forgets the screens.

Then separate four decision layers:

- **Most learnable decision:** the single product choice most worth remembering.
- **Transferable methods:** mechanisms that can survive outside this product.
- **Borrow now:** low-dependency moves that can enter near-term design or experiments.
- **Reference only:** attractive ideas whose brand, cost, operational, data, or relationship assumptions do not yet transfer safely.

Attach evidence IDs to every item. Preserve the user's language when it carries product taste. Replace it only when a shorter expression is demonstrably more precise. Record rejected directions so generic assistant abstractions do not return later.

### Formal report language

Build formal conclusions from a clear product decision, its mechanism, its user or business consequence, and any material dependency. Do not mechanically force every conclusion into one grammar or sentence structure. Prefer concrete product concepts and actions over poetic teaser copy when the section is meant for a review meeting. Keep cover hooks separate from body-card and report language.

For Markdown reports:

- use `###` headings for the major conclusion layers;
- use one primary bullet and, only when needed, one indented explanatory level;
- keep nesting to two levels maximum;
- start bullets with a bold judgment label so the page remains skimmable;
- use emoji as navigation markers, normally no more than one per major heading;
- keep the summary moderately short: compress repeated evidence instead of deleting the strength/shortcoming balance.

Avoid abstract label-only blocks such as `best thing to learn`, `method deposit`, or `adoption judgment` when they do not form a complete sentence. They sound like internal process vocabulary, not language a decision-maker can repeat.

## 2. Pinned conclusion

Place a compact conclusion directly below the gallery title for a full visual report. It should let a decision-maker understand the report before scanning the cards.

Use the formal report order:

1. overall evaluation, including one strength and one shortcoming;
2. core advantages;
3. what can be borrowed now versus only under conditions;
4. one cognitive upgrade.

Keep this area compact and high-efficiency: one dominant overall judgment, one short callout when it adds a decision or boundary, and concise ordered or unordered lists for the remaining takeaways. Do not render the responsibilities as several large equal-weight blocks or a second card grid. An editorial lead, compact band, asymmetric composition, or another suitable layout may work; choose by content and report rhythm rather than copying a previous teardown. Keep the thesis visually dominant, use real lists for report logic, and fit the section within roughly one desktop viewport band. Shorten repeated evidence before increasing its height. It is a reading guide, not a duplicate executive-summary slide.

When the user explicitly provides the questions they want to learn from, allow a `learnable-questions` variant. Replace the repeated overall-evaluation blocks with one short learning promise and exactly those questions, rewritten only for parallel grammar. Each question must point to a corresponding core-highlights card or chapter item; retain the formal overall evaluation and shortcoming elsewhere in the report rather than deleting them from the research asset.

## 3. Art-direction decision

Before CSS, answer these questions for every card:

1. What must win the first glance?
2. What evidence must still be recognizable at gallery size?
3. What is supporting context rather than another protagonist?
4. Does the canvas need a device, window, crop, diagram, or editorial type treatment?
5. How does this card change the rhythm after the previous card?

Record the result in the series plan:

- `visualRole`: intellectual job in the sequence;
- `focalElement`: one visual protagonist;
- `evidenceDensity`: amount of readable UI or sourced content;
- `composition`: spatial grammar;
- `rhythmRole`: sequence function.

Use these rules as defaults, not templates:

- One focal element should occupy the strongest area, contrast, or scale.
- Secondary elements should explain, locate, or contrast with the focal element.
- Use repeated boxes only for true comparison or enumeration with enough content.
- Change composition after two similar cards unless repetition is the point.
- A device shell must add product recognition, physicality, or hierarchy. Remove it when it reduces evidence legibility without adding those benefits.
- Let low-density insight cards breathe through typography and composition, not oversized empty containers.
- Let high-density evidence cards gain width, readable crops, and fewer competing annotations.

## 4. Post-render critique

Run the geometry critic, then inspect full-resolution cards and a contact sheet. The critic proposes suspects; a human visual pass decides whether they are real failures.

For every card, review:

- **Focal hierarchy:** can the first-glance winner be named immediately?
- **Evidence legibility:** does the visible UI still prove the claim at intended size?
- **Space use:** is negative space deliberate, or is the card unfinished?
- **Composition repetition:** does the sequence vary with meaning rather than decoration?
- **Title-image relation:** do they cooperate, or compete for attention?
- **Device treatment:** does the shell elevate the product, or merely consume pixels?
- **Report readiness:** does the card communicate a decision, not just present material?

Write each issue as `location → problem → consequence → edit`. Use severity:

- `must-fix`: misleading evidence, unreadable UI, broken hierarchy, accidental blank space, repetitive/unfinished composition, or weak report logic.
- `should-fix`: polish or rhythm issue that materially improves the set.
- `acceptable`: intentional choice with a clear editorial job.

Rerender until there are no `must-fix` items. Never mark a card approved only because its DOM geometry passes.
