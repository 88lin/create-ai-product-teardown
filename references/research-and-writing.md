# Research and Writing

## Contents

1. Evidence layers
2. Research sequence
3. Writing contract
4. Output registers and formal report language
5. Core-question handling
6. Claim boundaries
7. Product introduction sourcing

## 1. Evidence layers

Build the teardown from three independent layers.

| Layer | Purpose | Handling rule |
|---|---|---|
| User judgment | Preserve first-hand experience and product taste | Keep the intent; verify factual extensions |
| Visual evidence | Prove interface, interaction, state, copy, and product surface | Describe only what is visible or confirmed |
| Web evidence | Establish current product facts, context, reception, and missing features | Cite direct sources; distinguish fact from inference |

Never treat upload order as narrative order. Never use a style reference as product evidence.

For method extraction, preserve this priority: explicit user judgment first, visible screenshot evidence second, transferable abstraction third, web verification and boundaries fourth. Record the trace in working notes. Do not promote an assistant-invented framework into the primary method section merely because it sounds comprehensive.

## 2. Research sequence

1. Identify the product, official URL, current platform coverage, and date-sensitive facts.
2. Read official product pages, help pages, launch posts, changelogs, and direct team explanations.
3. Search independent reviews and public discussion to understand reception and criticism.
4. Search each explicit user question separately; do not assume the general product search answers it.
5. Compare web findings with screenshots and user observations.
6. Reconcile the screenshot date/version with the current product page and changelog.
7. Record what is verified, historical, changed, conflicted, inferred, or unavailable.

For mechanisms that are not publicly documented, say “公开资料不足” and explain only the observable behavior. Do not fabricate model choice, retrieval architecture, memory schema, or backend workflow.

For a fast-moving AI product, keep marketing, UI copy, technical documentation, and release notes as separate source types. A screenshot is historical evidence unless its version is known. If old onboarding copy says “all data is locked” while current technical documentation lists unencrypted fields, write the conflict and its dates; do not average the two claims into a vague statement.

## 3. Writing contract

Default to a compact Markdown source with no embedded images:

```markdown
# 产品名

## 1. 这是一个什么产品

One concise paragraph.

## 2. 产品核心亮点

- Highlight category
  - Evidence-backed explanation
  - Why it matters

## 3. 可沉淀的 AI 产品方法论

- Method category
  - Transferable design principle
  - Boundary or tradeoff
```

Use first- and second-level unordered lists for highlights and methods unless the user requests another structure. Keep the product introduction short. Prefer strong judgments supported by evidence over comprehensive feature inventories.

Do not embed card images in the Markdown when the images are delivered separately. Preserve source links close to claims or in a compact source section if web research was used.

## 4. Output registers and formal report language

Choose the register by delivery surface instead of treating all copy as interchangeable.

| Surface | Primary job | Default register |
|---|---|---|
| Social cover | Earn the click and identify the product | Concise benefit, tension, question, or distinctive judgment; never promise more than the evidence supports |
| Body card | Communicate one defensible product insight | Evidence-backed product judgment with enough mechanism and user value to stand alone |
| Gallery interpretation | Support a formal product review or competitive analysis | Explain what the product decision is, why it matters, and any material trade-off or reuse condition |
| Markdown | Preserve the research asset | Compact but richer synthesis with sources, boundaries, open questions, and reasoning that cards intentionally omit |

For formal body cards and gallery interpretation, reason through `product positioning → mechanism → user value → trade-off or risk → reuse condition`. Include only the links needed by the current claim; do not force every card into all five steps or the same sentence construction. Use varied, natural report language while keeping the logic explicit.

Prefer concrete product vocabulary such as:

- product positioning, capability boundary, information architecture, and interaction path;
- user task, usage cost, efficiency gain, learning cost, and feedback loop;
- dependency, trade-off, risk, validation condition, and applicable scenario.

Avoid metaphor-led teaser copy, casual verdicts, rhetorical questions, or social-media slogans in formal body cards and report interpretation. Reserve those devices for a cover when they improve click intent. Replace vague praise with the decision, mechanism, and consequence: describe what changed in the product, how the interaction or system works, and which user or product outcome it affects.

Do not mechanically turn every caption into the same formula. Labels and mini-headlines should name the product topic directly, for example product positioning, information architecture, interaction path, capability boundary, publishing feedback, or user research mechanism. Footers, chapter names, image captions, and gallery-side notes follow the same public language standard; internal labels about evidence management, production, layouts, or review do not belong in a formal report.

Keep adjacent interpretation additive. The card or screenshot shows what is visible; the neighboring copy explains what that evidence means, why the decision matters, and—when useful—what would need to be true before another product reuses it. Do not repeat the card headline in longer words.

## 5. Core-question handling

When the user adds a core question such as “How is its memory designed?”:

1. Research it independently.
2. Add the answer under the most relevant highlight or method category.
3. Separate public fact from inference.
4. Include the answer even if it was not part of the initial outline.
5. If the answer is unavailable, report the gap directly rather than omitting the question.

## 6. Claim boundaries

Use these labels in working notes, not necessarily in final prose:

- **Verified fact:** directly supported by a current source or visible UI.
- **User observation:** first-hand interpretation supplied by the user.
- **Synthesis:** a reasoned conclusion combining evidence layers.
- **Open question:** important but not publicly resolved.

Avoid vague “全网声量很好” statements without measurable or sourced evidence. If reception is mixed or data is thin, say so.

## 7. Product introduction sourcing

Build the introduction from first-party product definitions before adding teardown judgment:

1. Read the official repository README or repository description.
2. Read the official documentation overview plus a how-it-works, concepts, or quickstart page.
3. Reconcile how the product describes its category, target user, core job, execution boundary, and deployment model.
4. Write one compact formal description and cite the first-party links beside it.

In the public report, default to one primary official or real-product image. Use a second image only when it proves a distinct essential surface and the product category would otherwise be misleading. Do not use the introduction as a feature gallery, and do not lead with an analyst metaphor such as “it is not X” when the official product definition can state the category directly.
