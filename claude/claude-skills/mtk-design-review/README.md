# MTK Design Review

A Claude skill that reviews ad graphics and other marketing designs and writes feedback a designer can act on: what works, what to change, why, and the exact fix.

## What it does

1. Works out what it is looking at: the medium, where it will run, and which graphics are sizes of the same concept.
2. Reads every word and takes inventory of the elements, colors and imagery.
3. Runs a first-glance test: what you see first, what seems to be for sale, and what you are supposed to do.
4. Runs 15 core checks on any design, plus 6 ad checks on ad graphics.
5. Writes three to six points in order of impact. Each one says what it sees, why it matters and what to change. Where the wording is the fix, it writes the new wording and says what it replaces.

The feedback is written to be forwarded to the designer as it stands.

## Requirements

- Claude with skills enabled.
- The graphics as images, attached or pasted. No connectors are needed.

## Install

Add the skill to Claude from this folder. To package it for upload, zip this folder with `SKILL.md` and `references/` inside it and rename the zip to `mtk-design-review.skill`.

## Use

Share the graphics and ask in plain language, for example:

- "Give me feedback on these ad graphics."
- "Review this creative before I send it back to the designer."
- "Are these ready to publish?"
- "Full audit of this set." (adds a pass/flag table for every check)

Tell it, or expect it to assume:

| Input | Notes |
|---|---|
| The graphics | Full-size files work better than a contact sheet, where small text and image detail are hard to judge |
| Where they will run | Assumes Meta feed, Stories and Reels on a phone if you do not say |
| Caption and CTA button | Optional. Lets it check a drawn button and any paragraph text against what the placement already shows |

## Files

| File | Holds |
|---|---|
| `SKILL.md` | The workflow, the 15 core checks and the output format |
| `references/ad-graphics.md` | The 6 ad checks, Meta safe zones and the phone-feed text test |
| `references/examples.md` | Two worked reviews with invented brands, for voice and structure |

## The checks

**Core, for any marketing design**

1. Element count: 3 to 5 per graphic
2. Spacing and grouping
3. Color use: the 60/30/10 balance, contrast and the accent
4. Hierarchy
5. Size and color changes inside a headline
6. The strongest message leads
7. The headline says what is being sold
8. Wording that can be read the wrong way
9. Call to action
10. Small text has to earn its place
11. Readable at real size
12. Text over imagery
13. Flaws in the imagery
14. The image backs up the words
15. People look and face the right way

**Ad graphics only**

- A1. Logo: is it repeating the profile header?
- A2. A button inside the graphic: is it saying more than the platform button?
- A3. Detail belongs in the caption
- A4. One image per concept, across every size
- A5. Safe zones: overlays and cropping
- A6. Sizes for a phone feed

Every check has the same parts: the rule, when to flag it, when to leave it alone, and what to recommend.

## Defaults built into the skill

These are fixed in the files. Edit them if your team works differently.

- **Meta 9:16 safe zone:** top 14%, bottom 35% and 6% on each side kept clear, from Meta's Ads Guide. Last checked December 2026.
- **Cropping:** key content inside the centered square, and inside the centered 4:5 on a 9:16.
- **Color:** judged on the designed parts only, not the photo. About 60% dominant, 30% secondary and 10% accent, estimated by eye and judged by shape, so a 75/20/5 split passes. One accent, pointed at the action.
- **Image and copy:** the image has to show what the headline talks about, not only the general category.
- **People:** eyes on the camera, the text or the call to action, and body facing the text. The only exception is text that implies leaving or escape.
- **Spacing:** the gap between groups about twice the gap inside a group.
- **Text size:** the character test in `references/ad-graphics.md`. The minimum for supporting text is 36px on a 1080px-wide canvas, scaled by width on other sizes. That is about 65 characters across the full width of the graphic; more than about 75 is unreadable.
- **Length:** three to six points and roughly 150 to 350 words, ordered by impact. Checks that pass are not listed unless you ask for a full audit.
- **Voice:** first person, direct, each change stated as a recommendation with its reason.
- **Rewrites:** always labeled with the graphic, the element and the action. A quote on its own is never left as feedback.
- **Notes to you:** anything only you can settle (an assumption, an approval, something it could not check) comes after the feedback under "For you, not the designer", so the part above it is clean to forward.

The color split, the spacing ratio and the character thresholds are rules of thumb, not specifications.

## Known limits

- **Sizes and positions are estimates** read from the image, not measurements.
- **Only Meta placements have specific numbers.** Other platforms are reviewed on the same principles, without safe-zone figures.
- **Landing pages, emails and print** get the core checks only. There is no module for them yet.
- **Ad policy is not checked:** personal attributes, claims and special ad categories have no handling.
- **Safe-zone figures go stale** when Meta changes the Stories or Reels interface. Re-check them against the Ads Guide.
- **Lightly tested.** It has been checked against two ad sets so far. Expect to tune the thresholds and the wording as you use it.

## Used by the Meta ad skills

[`../mtk-meta-ad-creation/`](../mtk-meta-ad-creation/) and [`../mtk-ad-concepts/`](../mtk-ad-concepts/) fetch this folder's `SKILL.md` and `references/ad-graphics.md` from the `main` branch as reference material for any graphic they generate. If either file is moved or renamed, update the fetch URLs in both skills.

## Adding to it

- **A new check:** add it to `SKILL.md` or the relevant reference file with the same parts as the others.
- **A new medium:** add `references/<medium>.md` and a row to the "Other media" table in `SKILL.md`.
- **A new worked example:** add it to `references/examples.md`. This repo is public, so keep client names and client copy out.

------
Developed by William Boggs | https://whboggs.com
© 2026 William Boggs
