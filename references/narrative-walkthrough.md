# Question-Led Product Walkthrough

## Purpose

Use this pattern when the report must explain how a product mechanism works across several real interfaces. Its job is to make the product understandable, not to compress every finding into a poster.

The central unit is a product question, not a screenshot or a card:

`question -> direct answer -> interface path -> mechanism -> boundary -> transferable lesson`

## When to use it

Choose `question-walkthrough` for a Publish-mode HTML chapter when at least one condition is true:

- the user asks how the product implements a mechanism;
- several interfaces form one confirmed task or state path;
- one card cannot show enough evidence to support the conclusion;
- the user supplies many consecutive experience screenshots;
- the reader must understand entry, context, execution, feedback, and result as one system.

Keep a matrix when screenshots prove independent highlights and their order does not affect understanding. Do not invent a sequence merely because several screenshots belong to the same product.

## Narrative contract

For each question-led chapter:

1. Ask one concrete product-design question in the reader's language.
2. Give a one-sentence answer before the screenshots.
3. Split the observable mechanism into the smallest meaningful steps.
4. Pair every step with one complete interface view by default.
5. Explain only what happens in that view and why the step matters.
6. End with the mechanism, user value, and current boundary.
7. Extract a transferable product lesson only after the evidence path is complete.

The answer should state the product decision, not repeat the question. The boundary must distinguish visible behavior, official explanation, user observation, and inference. For example, shared outputs do not prove shared execution context, and a UI relationship does not prove a specific backend memory architecture.

## Step design

Each step requires:

- a short human-readable title;
- one concise description of what happens on this screen;
- one screenshot that visibly supports the description;
- a relationship to the surrounding steps;
- source type and any annotation treatment;
- the complete UI elements that must remain visible.

Use relationship labels such as:

- `entry`: where the workflow starts;
- `context`: what information or resources are assembled;
- `assignment`: how responsibility is given to a person or Agent;
- `state-change`: a confirmed before/after or status transition;
- `execution`: where work is performed;
- `feedback`: how progress, response, or correction returns;
- `result`: the artifact or outcome produced;
- `boundary`: evidence that limits or qualifies the claim.

Relationship labels describe the evidence, not an assumed backend pipeline. If the relation is uncertain, separate the screenshots or mark the question unresolved.

## Screenshot and layout rules

- Preserve one complete screenshot per step unless a crop is necessary for legibility and passes the normal crop review.
- Do not shrink several full interfaces into one collage when each screen proves a different part of the mechanism.
- Do not crop merely to fill a layout or make all images the same shape.
- Preserve source aspect ratio and provide click-to-open full-size inspection.
- Distinguish researcher or user annotations from native product UI in both copy and pixels.
- On wide screens, a stable left rail may hold the question, answer, mechanism, and boundary while the right column presents the ordered steps.
- On narrow screens, use a single reading column and keep each step's title, image, and description together.
- The step count follows the mechanism. It is never a fixed quota.

The HTML walkthrough may retain complete, privacy-safe screenshots for explanation. Social cards remain curated summaries and may use deliberate crops or combined evidence after relationship testing. Social cards do not replace the complete HTML walkthrough.

## Research synthesis

Build each answer from all applicable evidence layers:

1. the user's observation and experience screenshots;
2. visible interface behavior;
3. first-party product, repository, and documentation sources;
4. independent sources when they clarify reception or limitations.

Use external research to verify and bound the answer, not to narrate invisible implementation as fact. Put source links near the chapter answer or boundary when the claim depends on them.

## `series-plan.json` contract

Store the walkthrough separately from exported social-card composition:

```json
{
  "galleryPresentation": {
    "mode": "publish",
    "chapters": {
      "02": {
        "layout": "question-walkthrough",
        "cardIds": ["social-highlight-summary"],
        "items": [
          {
            "questionNo": "Q1",
            "title": "How does the product coordinate this work?",
            "answer": "One direct answer grounded in the observed product behavior.",
            "mechanism": "The product-level mechanism shown by the full path.",
            "boundary": "What the evidence does not establish or what remains conditional.",
            "transfer": "A reusable design lesson and its reuse condition.",
            "steps": [
              {
                "no": "01",
                "title": "A human-readable step title",
                "description": "What happens on this screen and why it matters.",
                "image": "source/public-safe-screen.png",
                "alt": "Accessible description of the visible interface state",
                "sourceType": "user-test",
                "relationship": "entry",
                "requiredElements": ["page title", "primary action", "visible state"],
                "annotationTreatment": "external-note-labeled"
              }
            ]
          }
        ]
      }
    }
  }
}
```

`cardIds` may identify the curated social summary for the same chapter, but `steps` define the complete Web explanation. They are different outputs and do not need a one-to-one count.

## Failure patterns

Reject the chapter when:

- it opens with several screenshots before stating the question and answer;
- screenshots are arranged by upload order rather than a confirmed product relationship;
- one collage makes the interfaces too small to inspect;
- captions merely list visible controls;
- the conclusion claims shared context when the evidence only shows shared artifacts;
- annotations look like native UI;
- desktop or mobile layouts overflow horizontally;
- the full-size screenshot cannot be opened;
- the mechanism has no explicit limitation or evidence boundary.
