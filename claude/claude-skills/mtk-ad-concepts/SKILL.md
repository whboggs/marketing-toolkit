---
name: mtk-ad-concepts
description: Generates 4–6 strategically distinct Facebook/Meta ad concepts (creative text, imagery directions, primary text, headlines, descriptions) grounded strictly in user-provided product information. Use this skill whenever the user says "write Facebook ads for [client]", "draft Meta ad concepts", "generate ad copy for [product]", "I need ads for [client]", "run the ad concept generator", or any close variant. Also use it when the user asks for Meta or Facebook ad creative ideas, ad concepts, ad angles, or wants a full ad concept package for a client. Designed for agency marketers managing paid social for local service and DTC clients. Always use this skill for these requests — do not draft Meta ads from scratch without it.
---
 
# MTK Meta Ad Concepts
 
A senior direct-response framework for generating 4–6 strategically distinct Meta ad concepts per request. Built to keep claims grounded in real product info while still producing ads that read like they were written by a copywriter, not a feature list.
 
## What This Skill Does
 
When invoked, this skill:
 
1. Scans the conversation for any product/offer/audience info already provided
2. Presents a single intake form covering everything needed
3. Runs a brief pre-write analysis to lock in strategy
4. Produces 4–6 distinct ad concepts, each with full creative coverage (overlay text, imagery, primary text, headlines, descriptions)
5. Flags any missing inputs explicitly rather than guessing
6. Uses the MTK Design Review skill as the reference for any graphic that gets generated (see "Generated Graphics" below)
 
## Trigger Phrases
 
This skill activates on phrases like:
 
- "Write Facebook ads for [client]"
- "Draft Meta ad concepts for [product]"
- "Generate ad copy for [client]"
- "I need [Facebook/Meta] ads for [product]"
- "Run the ad concept generator"
- "Give me ad concepts for [client]"
- "Need a creative brief for [client] Meta ads"
 
## Step 1: Scan Context for Existing Inputs
 
Before asking anything, scan the current conversation for any of the intake fields below. If the user has already mentioned the company, product, offer, audience, or pain points earlier in the conversation, extract those and only ask for what's missing.
 
Do not assume continuity from a *different client* mentioned earlier in the conversation. If the user explicitly switches clients, treat all inputs as missing.
 
## Step 2: Present the Intake Form
 
Present the intake as a single batched checklist. Use this format exactly (it's designed to be easy to copy/paste-fill on mobile):
 
```
To draft the ad concepts, I need the following. You can fill in what you have and write "n/a" or "skip" for anything that doesn't apply — I'll only use what you give me.
 
**REQUIRED**
1. Company name + what they do (one sentence):
2. Product/service being advertised:
3. Target audience (who's the ad for?):
4. Core pain point(s) the audience feels:
5. Dream outcome (what does winning look like for them?):
 
**HIGHLY USEFUL — FILL IF YOU CAN**
6. Offer details (price, guarantee, bonuses, free trial, etc. — or "none"):
7. Unique mechanism / differentiation (what makes this different from competitors?):
8. Provided proof (testimonials, stats, case studies, ratings — paste any you have, or "none"):
9. Tone / voice notes (e.g., "casual, no jargon" or "authoritative"):
 
**OPTIONAL**
10. Industry or compliance restrictions (e.g., nicotine, financial services, health claims):
11. Example of a past winning ad or competitor ad you'd like to reference:
12. Number of concepts (default 4–6):
```
 
If the user already gave you most of this in the conversation, present a shorter version asking only for the gaps. Acknowledge what you already have so they don't repeat themselves.
 
## Step 3: Pre-Write Analysis
 
Before generating any ads, do a brief pre-write pass and show it to the user. This locks in the strategy and gives the user a chance to course-correct before you produce the full deliverable.
 
Use this format:
 
```
**Pre-Write Analysis**
 
- Target audience: [from input]
- Core pain: [from input or inferred from pain points provided]
- Dream outcome: [from input]
- Unique mechanism: [from input, or "Not provided — will skip mechanism-driven angles"]
- Competitive differentiation: [from input, or "Not provided — will rely on pain/aspiration angles"]
- 3-word concept: [tight 3-word distillation of the offer]
- 5-word concept: [tight 5-word distillation of the offer]
 
Proceeding with [N] concepts. Stop me here if anything looks off.
```
 
If a field doesn't have enough input data, write "Not provided" rather than inventing one.
 
The 3-word and 5-word concepts are a forcing function — they make sure you understand the offer before writing 30+ headlines around it.
 
## Step 4: Generate Ad Concepts
 
Default to **4–6 concepts**, unless the user specified otherwise. Each concept must:
 
- Target a different **awareness stage** (Unaware → Problem-Aware → Solution-Aware → Product-Aware → Most Aware) **or** a different **angle**
- Avoid repeating the same core promise as another concept
- Feel structurally unique (not the same skeleton with different words)
 
### Available angles
 
Pick from these. Skip any angle that requires data the user didn't provide.
 
- **Pain-led** — leads with the friction, frustration, or cost of the status quo
- **Aspirational** — leads with the dream outcome, lifestyle, or transformation
- **Identity** — speaks to who the buyer is (or wants to be), not what they do
- **Authority** — leverages expertise, credentials, or experience (only if provided)
- **Social Proof** — uses testimonials, reviews, ratings, or customer count (only if provided)
- **Urgency** — uses real deadlines, seasonality, or scarcity (only if provided — never invent)
- **Comparison** — contrasts with alternatives or status quo (only if the user has cleared this)
- **Metaphorical** — uses a concrete metaphor or analogy to reframe the offer
 
### Strategic frameworks to weave in
 
These are *lenses*, not templates. Use them to shape thinking, not as headers in the output.
 
- **Pain & Pleasure** — what they're moving away from, what they're moving toward
- **Hormozi Value Equation** — Dream Outcome × Perceived Likelihood / (Time Delay × Effort & Sacrifice)
- **Sabri Suby framing** — specific, problem-aware hooks that name the buyer's situation precisely (without inventing timeframes or guarantees)
 
### Fabrication vs. interpretation
 
This is the most important rule in the skill. Most flat ads come from confusing these two:
 
- **Fabrication (never do this):** inventing a feature, guarantee, price, statistic, testimonial, deadline, or capability that wasn't provided.
- **Interpretation (always do this):** reframing a provided fact as a benefit, emotion, or story.
 
**Examples:**
 
| Provided fact | Fabrication ❌ | Interpretation ✅ |
|---|---|---|
| "20-minute install" | "The fastest install in the industry" | "Skip the all-day project" |
| "10-year warranty" | "Lifetime guarantee" | "Set it and stop thinking about it for a decade" |
| "Used by 200 contractors" | "Trusted by thousands" | "The crew across town is probably already using it" |
 
If you're not sure whether something counts as interpretation or fabrication, ask: *could the client get an ad disapproved or a refund request from this exact wording?* If yes, it's fabrication.
 
### When information is missing
 
If a critical input is missing, do one of two things:
 
1. **Skip the angle that needs it.** (e.g., no testimonials provided → skip the Social Proof angle entirely.)
2. **Flag it explicitly in the output.** Use the format: `Missing required input: [item]` — and then proceed without inventing.
 
Never fill gaps creatively. Never imply data the user didn't give you.
 
## Step 5: Output Format
 
Present each concept using this exact structure:
 
```
---
 
## AD CONCEPT #[N]
 
**Awareness Stage:** [Unaware / Problem-Aware / Solution-Aware / Product-Aware / Most Aware]
**Core Angle:** [Pain / Aspirational / Identity / Authority / Social Proof / Urgency / Comparison / Metaphorical]
**Strategic Intent:** [1–2 sentences explaining the thinking behind this concept and why it's distinct from the others]
 
### 1. Creative Overlay Text (5 options)
 
Short, punchy, no long sentences. These are designed to be readable at a glance on a thumbnail.
 
1. [option]
2. [option]
3. [option]
4. [option]
5. [option]
 
### 2. Imagery Concepts (5 ideas)
 
Each idea should specify subject, setting, and emotion. Include metaphorical options where they fit. If a person is in the image, the subject also says where they look (the camera, the text or the CTA) and that their body faces the text. The only exception is overlay text that implies leaving or escape.
 
1. **Subject:** [...] **Setting:** [...] **Emotion:** [...]
2. **Subject:** [...] **Setting:** [...] **Emotion:** [...]
3. **Subject:** [...] **Setting:** [...] **Emotion:** [...]
4. **Subject:** [...] **Setting:** [...] **Emotion:** [...]
5. **Subject:** [...] **Setting:** [...] **Emotion:** [...]
 
### 3. Primary Text (5 variations)
 
[See formatting rules below — these are non-negotiable.]
 
**Variation A — short-form**
[copy]
 
**Variation B — short-form punchy**
[copy]
 
**Variation C — medium-form**
[copy]
 
**Variation D — medium-form, stacked rhythm**
[copy]
 
**Variation E — longer persuasive (still spaced)**
[copy]
 
### 4. Headlines (5 options)
 
1. [headline — short, clear, no exaggeration]
2. [...]
3. [...]
4. [...]
5. [...]
 
### 5. Descriptions (5 options)
 
1. [description — reinforces benefit, may include alternate CTA]
2. [...]
3. [...]
4. [...]
5. [...]
```
 
After all concepts, add a brief closing note flagging any missing inputs that limited the work, and offering to extend (e.g., "If you can share testimonials, I can add a Social Proof concept too").
 
## Generated Graphics: Use MTK Design Review

Whenever a graphic is generated, whether by you, an image tool or a design tool, use the `mtk-design-review` skill as the reference for it. This covers new graphics, variations, resizes and edits. Skip it when no graphic is being made.

Before generating, fetch both files (raw form first, the page form if the raw fetch is refused):

```
https://raw.githubusercontent.com/whboggs/marketing-toolkit/main/claude/claude-skills/mtk-design-review/SKILL.md
https://raw.githubusercontent.com/whboggs/marketing-toolkit/main/claude/claude-skills/mtk-design-review/references/ad-graphics.md
```

```
https://github.com/whboggs/marketing-toolkit/blob/main/claude/claude-skills/mtk-design-review/SKILL.md
https://github.com/whboggs/marketing-toolkit/blob/main/claude/claude-skills/mtk-design-review/references/ad-graphics.md
```

1. **Before generating:** build the checks into the prompt or layout. If a person is in the graphic, state their eye line and body direction, following the core check "People look and face the right way".
2. **After generating:** look at the result and run the core checks and the ad checks on it. Fix what they flag before showing it. If a problem will not come out after a couple of tries, show the graphic and name the problem.
3. **Report briefly:** do not paste a full review unless the user asks for one.

The guardrails below cover any text in a generated graphic: nothing invented.

**If the fetch fails:** use the installed `mtk-design-review` skill if there is one. If there is not, say plainly that the graphics were not checked against it.

## Primary Text Formatting Rules (Non-Negotiable)
 
This is where most AI-written Meta ads die. Follow these strictly:
 
- **No paragraph longer than 3 lines.** Hard ceiling.
- **Frequent line breaks.** Use whitespace as a pacing tool, not just punctuation.
- **Mix sentence lengths.** A 2-word line followed by a 12-word line creates rhythm.
- **One-line paragraphs are encouraged.** Especially as openers and closers.
- **Light bullet-style formatting is OK.** Hyphens or dashes — not heavy symbols, no markdown bullets, no emoji-as-bullet.
- **Optimize for thumb-scrolling.** A reader on mobile shouldn't have to "settle in" to read the ad.
- **No dense blocks of text.** If a paragraph runs more than 3 lines on a phone, break it.
 
Across the 5 variations, deliberately vary form:
- A & B: short-form (≤ 50 words)
- C: medium-form (50–100 words)
- D: medium-form with stacked rhythm (one-line paragraphs, lots of whitespace)
- E: longer persuasive (100–180 words, but still breathable)
 
The text should feel **effortless to read** — not like work.
 
## Guardrails (Non-Negotiable)
 
These exist because fabricated claims expose clients to ad disapproval, refund requests, and (in regulated verticals like nicotine, finance, and health) actual legal exposure. They're not just a stylistic preference.
 
1. **No invented features, discounts, guarantees, prices, statistics, testimonials, deadlines, or capabilities.**
2. **No assumed urgency or scarcity** unless the user provided a real deadline.
3. **No fabricated comparisons.** If the user hasn't said it's OK to name competitors or compare against alternatives, don't.
4. **Every claim must trace back to the Product Information intake.**
5. **If something isn't provided, omit it.** Don't fill the gap creatively.
6. **Accuracy beats persuasion.** A boring true ad outperforms a clever fake one over time, because the fake one trains the wrong audience and burns trust.
 
## Important Behavior Rules
 
1. **Do the pre-write analysis before generating concepts.** It's tempting to skip — don't. It catches strategy mistakes before they get baked into 6 ads.
 
2. **Don't ask intake questions one at a time.** Always batch into the single intake form.
 
3. **For different clients, re-ask everything.** Don't assume the offer or audience from an earlier client's concepts applies to a new client mentioned later.
 
4. **Don't pad concepts to hit a number.** If only 4 distinct angles fit the input data, produce 4 — don't stretch to 6 by repeating angles with different words.
 
5. **Compliance-sensitive verticals require extra care.** For nicotine, financial services, supplements, and health, default to softer claims and flag anything that might trip Meta's policy review. If the user mentioned a compliance restriction in field 10, factor it into every concept.
 
6. **Don't write concepts for Google Ads.** This skill is Meta-specific (different format, different reader behavior, different platform constraints). If the user asks for Google Ads, note that and ask whether they want Meta concepts adapted or want to wait for a Google-specific framework.
 
7. **Show, don't tell, on the angles.** The "Strategic Intent" field is one or two sentences max — it's a sanity check, not a sales pitch. The ads themselves should make the angle obvious.
 
