# Screenshot and Layout Decisions

## Contents

1. Material roles
2. Relationship test
3. Geometry and fidelity
4. Mobile, desktop, and mixed surfaces
5. Long desktop captures
6. Device frames and annotations
7. Privacy-safe derived assets

## 1. Material roles

Assign every image exactly one primary role before composition:

1. **Product evidence:** a real product surface that may appear in the final card.
2. **Supporting evidence:** directly supports the claim but is not the main product view.
3. **Information input:** articles, comments, evaluations, conversation excerpts, or background material used for thinking and writing.
4. **Style reference:** used only for composition, visual quality, device treatment, spacing, or texture.

When uncertain, keep the image out of the card until its role is clear. External opinions default to information input.

## 2. Relationship test

Before combining screenshots, complete this sentence for each one:

> This screenshot proves ______.

Combine screenshots only if their claims form a confirmed relation:

- same feature, different state;
- entry to result;
- before to after;
- current view to a confirmed child page;
- explicit comparison.

Sibling product channels may share one card when the interface explicitly presents them as different mechanisms for the same user goal and the distinction is itself the claim—for example, a lightweight proactive message and a long-form letter for asynchronous return. Place them in separate labeled zones; this exception never permits overlap.

Do not draw arrows between unrelated inputs. Do not infer a workflow because images were uploaded together. If two screenshots prove independent claims, give them separate cards.

Overlapping pixels are a stronger claim than sharing a card. Use screenshot overlap only for a confirmed parent-child view, magnification, or same-feature state detail. The foreground image must clarify the background image. If the relationship is merely thematic, place the screenshots in separate zones; if the claims are independent, use separate cards. Never use overlap to fill negative space.

## 3. Geometry and fidelity

Treat the screenshot as immutable evidence.

- Preserve its original aspect ratio.
- Never stretch or squeeze to fill a frame.
- Use full containment, deliberate crop, or a different canvas.
- Keep an untouched master file.
- Do not redraw UI or text with an image generator.
- Mark redactions and crops in working notes.
- Keep researcher annotations separate from native product pixels.

Recommended CSS:

```css
img[data-source-shot] {
  display: block;
  width: 100%;
  height: auto;
  object-fit: contain;
}
```

Validate the rendered ratio against `naturalWidth / naturalHeight` before export.

Treat evidence density as part of fidelity. An image container is invalid when blank UI, redaction covers, or letterboxing dominate and the remaining product evidence cannot be read at the intended size. In that case, tighten the crop, split the source into clearly labeled non-overlapping regions, replace the region with concise copy, or remove it. Do not keep an empty screenshot-shaped panel for symmetry.

Match panel height to the semantic unit. Short messages, compact toggles, and small counters should use content-sized frames rather than inheriting equal-height containers from longer evidence. Empty-state copy can be evidence, but empty background is not.

### Crop completeness protocol

Every crop or merged composition must pass three separate inspections:

1. **Pre-crop:** name the semantic unit and list every element that must remain complete, such as the heading, label, icon, control, explanation, state, and result. Include a safety margin around the unit.
2. **Derived asset:** inspect the crop or redacted image alone at full resolution. Check all four edges. Reject clipped first or last glyphs, half icons, partial toggles, cut containers, missing labels, or context that no longer explains the evidence.
3. **Final composition:** inspect the exported card because `object-fit`, masks, frames, or positioned containers may crop the derived asset again. Default evidence images to `contain`; allow `cover` only after this pass.

Record `requiredElements` and `cropReview: "passed"` in `series-plan.json`. Never mark a crop passed from coordinate inspection alone.

When annotations or privacy-sensitive pixels touch native UI, do not place a broad cover over both. Use a precise mask that stops before native elements, exclude the entire affected subcomponent, select a different safe region, or omit the screenshot. Partial native UI is a hard failure even when the private content is hidden.

## 4. Mobile, desktop, and mixed surfaces

### Mobile-first source set

Use 1080 × 1440 px (3:4) as the default social card. A vertical phone can be the main visual without becoming unreadably small.

### Desktop-first source set

Classify the evidence goal before choosing a canvas. Use a horizontal or wide evidence card when the overall workspace or spatial relationship matters. Use a detail crop inside a 3:4 social card when one control or result matters. Maintain series consistency through type, spacing, labels, and color rather than identical canvas ratios.

Inspect the post-layout content footprint, not just the source aspect ratio. A wide, shallow desktop crop paired with two or three concise points will often leave a tall 3:4 card visibly unfinished. If meaningful content ends above roughly 75% of the card, switch to 4:3 or 16:10, or redesign the information hierarchy. Unassigned bottom whitespace is not a valid consistency device.

### Mixed source set

Choose the ratio per section or card. A mobile section may use vertical cards while a desktop section uses wide cards. Keep the gallery and visual grammar consistent.

## 5. Long desktop captures

This is a heuristic, not a fully validated universal rule.

First decide what the long capture must prove. Then choose one of these treatments:

1. **Full overview + detail crop:** show the whole page for orientation, then pair it with one or two clearly marked crops for readable evidence.
2. **Segmented sequence:** split the page into consecutive cards when each section supports a different claim.
3. **Wide evidence canvas:** use a larger horizontal card when spatial relationships matter.
4. **Scrollable review artifact:** preserve the full capture in the HTML gallery while using selected details in social cards.

Treat the master, overview, detail crop, and social composition as different evidence roles. Record crop coordinates in `series-plan.json`; do not overwrite the master.

Never compress a long desktop page into a narrow phone frame. Never crop without retaining the full master and recording which region was used. Avoid repeating the same content in overview and detail unless the detail is explicitly labeled as a magnification.

## 6. Device frames and annotations

Use a device or browser frame only when it improves orientation or presentation.

- Match the frame to the screenshot ratio; never let the frame dictate distortion.
- Keep phones consistent in perspective, baseline, lighting, and metal/glass treatment.
- Give desktop hero and overview screenshots an equally resolved physical or window treatment: bezel, restrained camera detail, base or stand when appropriate, ambient shadow, and a clean screen mask. A raw rectangular desktop screenshot should not feel visually cheaper than a phone mockup in the same series.
- Do not count a three-dot browser bar as a Mac shell. A `macbook-shell` needs a dark physical bezel, camera detail, clean screen clipping, a metal base/hinge, and a coherent shadow; a `monitor-shell` needs a bezel plus stand/base. Declare the chosen treatment in `series-plan.json` and the card DOM.
- Use the platform-appropriate shell: phone for mobile, laptop/monitor/browser window for desktop, tablet for tablet. Do not reuse one device form across surfaces.
- Reserve laptop/monitor shells for complete workspaces, product overviews, and covers. For settings, messages, toggles, and other UI evidence, prefer a light browser/window frame or direct crop so the shell does not consume readable pixels.
- Use small line icons, chips, dividers, and micro-labels to explain real information.
- Keep annotations outside effective UI regions whenever possible.
- Avoid decorative arrows that imply an unverified flow.
- Do not let labels, conclusion strips, or page numbers overlap evidence.

User or researcher markup already present in a source screenshot is not native UI. Remove it from the public derived asset when it could mislead the reader, then express the judgment as card copy or a clearly external annotation. Preserve the untouched master for audit.

### Repeated short-copy containers

Do not give three short statements three tall cards merely to fill a row or column. Check the rendered text footprint of every repeated container. If the copy occupies less than about half the container height and the rest is only background, the component is oversized. Use one of these instead:

- a compact divider list;
- one conclusion band with three short labeled columns;
- a content-height stack;
- a wider canvas with screenshot and interpretation side by side.

Large negative space can support a poster headline or focal object. It does not justify unfinished body-card containers.

## 7. Privacy-safe derived assets

Inspect the full-resolution master before choosing a crop. Public outputs should omit or cover passwords, API keys, full local paths, real memory entries, private instructions, contacts, conversations, account identifiers, and unrelated personal data.

Record for every sensitive source:

- `privacyRisk`: `low`, `medium`, or `high`;
- the original source ID;
- a safe `publicAsset` path, if one exists;
- source-pixel crop coordinates;
- redaction or cover rectangles and their purpose;
- whether researcher annotations were retained, removed, or restated as external copy.

Use a derived asset for public composition and leave the master untouched. When redaction would erase the evidence itself, exclude the image from public cards and keep it `archive-only`.

After every crop or redaction pass, review the derived asset by itself before placing it in a card, then review the final card after CSS layout. Check privacy, usefulness, and edge completeness: a safe image that no longer proves the claim or cuts native content is not a publishable evidence asset.
