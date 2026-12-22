# MTK Meta Ad Concepts

A Claude skill that generates 4–6 strategically distinct Facebook/Meta ad concepts from product information you supply. Each concept targets a different awareness stage or angle, and every claim has to trace back to what you provided.

## What it does

1. Scans the conversation for product, offer and audience details you have already given.
2. Presents one batched intake form for whatever is missing.
3. Shows a short pre-write analysis (audience, pain, dream outcome, mechanism, 3-word and 5-word concept) so you can correct the strategy before it writes.
4. Produces 4–6 concepts. Each one includes:
   - Awareness stage, core angle and strategic intent
   - 5 creative overlay text options
   - 5 imagery concepts (subject, setting, emotion)
   - 5 primary text variations, from short-form to longer persuasive
   - 5 headlines
   - 5 descriptions
5. Flags missing inputs instead of guessing, and skips any angle that needs data you did not provide.
6. If graphics are generated from the concepts, fetches the MTK Design Review skill, [`../mtk-design-review/SKILL.md`](../mtk-design-review/SKILL.md), builds to its checks and runs them on the result.

## Requirements

- Claude with skills enabled.
- Product information for the client. No connectors are needed; this skill writes concepts and does not build ads. Generating graphics from them needs an image or design tool.

## Install

Add the skill to Claude from `SKILL.md` in this folder. To package it for upload, zip this folder with `SKILL.md` inside it and rename the zip to `mtk-ad-concepts.skill`.

## Use

Ask in plain language, for example:

- "Draft Meta ad concepts for [product]."
- "Give me ad concepts for [client]."
- "Need a creative brief for [client] Meta ads."

The intake form asks for:

| Input | Required? |
|---|---|
| Company name and what they do | Required |
| Product or service being advertised | Required |
| Target audience | Required |
| Core pain points | Required |
| Dream outcome | Required |
| Offer details, unique mechanism, proof, tone notes | Highly useful |
| Compliance restrictions, reference ads, number of concepts | Optional |

## Rules built into the skill

- **No fabrication.** No invented features, discounts, guarantees, prices, statistics, testimonials, deadlines or capabilities. Reframing a provided fact as a benefit is fine; inventing one is not.
- **No assumed urgency or scarcity** unless you supplied a real deadline.
- **No competitor comparisons** unless you have cleared them.
- **Primary text formatting:** no paragraph longer than 3 lines, frequent line breaks, and varied length across the 5 variations.
- **Meta only.** It does not write Google Ads concepts.
- **Regulated verticals** (nicotine, financial services, supplements, health) default to softer claims and flag likely policy issues.

## Used by MTK Meta Ad Creation

[`../mtk-meta-ad-creation/`](../mtk-meta-ad-creation/) fetches this folder's `SKILL.md` from the `main` branch when a request asks for concepts, angles or a creative brief. If this file is moved or renamed, update the fetch URLs in that skill's `SKILL.md`.

------
Developed by William Boggs | https://whboggs.com
© 2026 William Boggs
