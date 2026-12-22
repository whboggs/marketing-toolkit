---
name: "mtk-meta-ad-creation"
description: "Writes publish-ready Facebook/Meta ad copy (5 primary texts, 5 headlines, 5 descriptions) from the client's site and supplied creative, then builds the ads in the Meta ad set with enhancements, Related Media and Multi-Advertiser Ads off. Use for \"create Facebook ads\", \"write Meta ad copy\", \"make ads for [client]\"."
---

# MTK Meta Ad Creation

Generates a complete, publish-ready Facebook/Meta ad copy set — 5 primary texts, 5 headlines, 5 descriptions — grounded strictly in real information from the client's website and any provided transcript. The output is optimized for fast copy/paste into Meta Ads Manager: every single line item is delivered as its own code block.

This skill is deliberately narrow. It does not produce imagery directions, awareness-stage strategy, or multi-concept creative briefs on its own — for those it fetches the MTK ad concepts framework from GitHub (see "Concept Requests" below). This one exists to turn a real website into ship-ready ad text with correct character limits and zero fabrication, and then to build the ads in Meta Ads so the user does not have to paste the copy in by hand.

## What This Skill Does

When invoked, this skill:

1. Gets the client's website URL (asks if not already provided)
2. Asks whether the user has any creative to work from — ad graphics, video transcripts, existing copy, or brand notes
3. Scans the website to gather real product/service info, offers, and proof
4. Incorporates the website plus any creative and transcript the user provided
5. Produces exactly 5 primary texts, 5 headlines, and 5 descriptions
6. Delivers each line item as a separate code block for easy copy/paste
7. Leaves calls to action out of the copy entirely
8. Ends the generation with the landing page link in its own code block, followed by the Meta UTM query in its own code block (the UTM query only when the user specified the ads are for Meta)
9. Never invents information that isn't in the prompt, the website, the creative, or the transcript
10. For Meta ads with supplied media, builds the ads in the Meta ad set afterwards (Step 6), with all enhancements, Related Media and Multi-Advertiser Ads off, and publishes only on approval
11. Uses the MTK Design Review skill as the reference for any graphic it generates (see "Generated Graphics" below)

## Trigger Phrases

Activate on phrases like:

- "Help me create Facebook ads"
- "Write Facebook ad copy for [client]"
- "I need FB/Meta ad copy for [client]"
- "Make me ads for [client]'s website"
- "Generate ad copy from this site: [url]"
- "Give me primary texts, headlines, and descriptions for [client]"

If the user instead asks for ad *concepts*, *angles*, *imagery ideas*, or a *creative brief*, follow "Concept Requests" below before doing anything else.

## Concept Requests: Fetch the Framework First

Only when the request is for concepts, angles, imagery ideas, or a creative brief, fetch the MTK ad concepts framework before writing anything. Do not fetch it for plain copy-and-build requests.

Fetch this file (raw form first, the page form if the raw fetch is refused):

```
https://raw.githubusercontent.com/whboggs/marketing-toolkit/main/claude/claude-skills/mtk-ad-concepts/SKILL.md
```

```
https://github.com/whboggs/marketing-toolkit/blob/main/claude/claude-skills/mtk-ad-concepts/SKILL.md
```

- Follow the fetched file's intake, analysis and output format for the concepts. It is the current version; do not work from a remembered or locally installed copy when the fetch succeeds.
- The rules in this skill still apply to anything built from the concepts: the grounding rule, no CTA in the copy, the character limits, and every setting in Step 6 when ads are created.
- **If the fetch fails** (blocked, not found, empty, or not the concepts framework): say so plainly, do not improvise a concept framework, and offer to continue with the standard 5/5/5 copy set instead.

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

The grounding rule in Step 3 covers any text in a generated graphic. The no-CTA rule in Step 4 applies to the ad copy, not to the graphic; for a button inside a graphic, follow ad check A2. Creative the user supplied is theirs: do not review or change it unless they ask.

**If the fetch fails:** use the installed `mtk-design-review` skill if there is one. If there is not, say plainly that the graphics were not checked against it.

## Step 1: Get the Website and Any Creative

Before writing anything, gather two things: the client's website, and any creative the user wants the ads built around.

1. Scan the conversation for a URL and for any creative already provided (attached images, a pasted transcript, existing ad copy). Use whatever is already there.
2. Ask for whatever is missing in a single batched prompt so it's easy to answer on mobile, then wait:

```
Two quick things before I write the ads:

1. What's the client's website? I'll scan it so the copy stays grounded in real product info.
2. Do you have any creative to work from — ad graphics/images, a video transcript, existing ad copy, or brand notes? Attach or paste anything you've got, or say "none".
```

Do not proceed to writing copy until you have a website to scan (or, if there's truly no website, the product details or a transcript to work from).

### Handling the creative

- **Graphics / images:** view them. Read any on-image text, note the visual angle and tone, and make sure the copy complements what the image already says rather than repeating it.
- **Video transcripts:** treat as a primary grounding source — pull hooks, phrasings, and real claims straight from what's said.
- **Existing ad copy / brand notes:** use for voice, tone, and positioning cues, and to avoid duplicating a hook they already run.

If the user says "none," proceed with the website (and prompt) as the only grounding sources.

## Step 2: Scan the Website

Fetch the website and read it for grounding material. Prioritize pages that reveal what the business actually sells and how it positions itself:

- Homepage
- Product / service pages
- About page (for positioning, credentials, story)
- Pricing / offers page (only use real prices/offers found here)
- Testimonials / reviews (only use real proof found here)

Pull out, in your own working notes:

- What the business sells (exact product/service names)
- Who it's for
- Concrete features, specs, and differentiators stated on the site
- Any real offers, guarantees, or prices
- Any real proof (ratings, testimonials, stats, credentials)
- Tone/voice cues from the existing copy

If a transcript, ad graphics, or additional notes were provided in Step 1, treat them as equally valid grounding sources alongside the website.

If the website can't be fetched (paywall, login, broken link, or access blocked), tell the user plainly and ask them to paste the relevant content or a transcript. Note that they may need to check the site is publicly reachable. Do not guess at what the site "probably" says.

## Step 3: Grounding Rule (Non-Negotiable)

**Do not invent information that does not exist in the prompt, the website, the provided creative, or the transcript.**

This is the core rule. Fabricated claims expose the client to ad disapproval, refund requests, and — in regulated verticals — legal risk.

- **Fabrication (never):** inventing a feature, guarantee, price, statistic, testimonial, deadline, discount, or capability that isn't in a grounding source.
- **Interpretation (always):** reframing a real fact as a benefit or emotion.

| Real fact on the site | Fabrication ❌ | Interpretation ✅ |
|---|---|---|
| "Installs in 20 minutes" | "Fastest install in the industry" | "Skip the all-day project" |
| "10-year warranty" | "Lifetime guarantee" | "A decade of not thinking about it" |
| "Serving Salt Lake since 2009" | "Utah's #1 rated" | "A local name since 2009" |

If a persuasive element (urgency, scarcity, a specific number, social proof) isn't backed by a grounding source, leave it out. Accuracy beats persuasion — a true ad outperforms a clever fake one over time.

## Step 4: Ad Copy Requirements

Produce exactly:

- **5 primary texts** — Keep the hook (the opening line, the part shown before "...more" truncation) **under 125 characters**. The full primary text may run longer than 125 characters — that's fine, it just truncates — but the hook must land the point on its own. Vary the 5 across length and angle so they're genuinely distinct, not one idea reworded.
- **5 headlines** — **40 characters or less** each. Short, clear, benefit- or offer-led. No exaggeration beyond what the site supports.
- **5 descriptions** — **25 characters or less** each. Use **unambiguous descriptions of the product/service** — the reader should know exactly what's being offered from the description alone. This is not the place for clever teasers; it's the place for clarity.

### No CTA

Do not add a call to action anywhere in the copy — not in primary texts, headlines, or descriptions. The CTA is handled by the button chosen during ad setup, so the copy should not duplicate it.

- No closing lines like "Call today", "Give us a call", "Learn more", "Get a quote", "Book now", "Visit our site", or "Let's talk about your project".
- No phone numbers, email addresses, or URLs inside the copy.
- This holds even when a transcript or the website ends on a CTA (e.g., a video that closes with "give us a call") — use the rest of the source and drop the CTA.
- End each primary text on its last real point about the product or service.

### Character-count discipline

The limits are tight, especially descriptions at 25 characters. Before finalizing:

- Count characters on every headline (≤40) and every description (≤25). Trim anything over.
- Confirm each primary text's hook is under 125 characters.
- If a description can't be made unambiguous within 25 characters, prefer the clearest short noun phrase (e.g., "Metal roof installation", "24/7 emergency plumbing") over a vague or truncated one.

Do not put character counts *inside* the code blocks — they must stay clean for copy/paste. If you want to show counts, put them in plain text outside the block.

## Step 5: Output Format

Deliver each line item as its **own separate code block** so the user can copy/paste one at a time. That means **15 code blocks total**: 5 for primary text, 5 for headlines, 5 for descriptions. Group them under clear headers.

Use exactly this structure:

````
## Primary Text

**Primary Text 1**
```
[primary text — hook under 125 chars]
```

**Primary Text 2**
```
[primary text]
```

**Primary Text 3**
```
[primary text]
```

**Primary Text 4**
```
[primary text]
```

**Primary Text 5**
```
[primary text]
```

## Headlines

**Headline 1**
```
[headline — 40 chars or less]
```

**Headline 2**
```
[headline]
```

**Headline 3**
```
[headline]
```

**Headline 4**
```
[headline]
```

**Headline 5**
```
[headline]
```

## Descriptions

**Description 1**
```
[description — 25 chars or less, unambiguous product/service]
```

**Description 2**
```
[description]
```

**Description 3**
```
[description]
```

**Description 4**
```
[description]
```

**Description 5**
```
[description]
```
````

Do not bundle multiple line items into one code block. One code block per line item is the whole point — it's what makes the output paste-ready.

### Link and UTM query (end of the generation)

The very last things in the generation — after the 15 copy blocks and after the closing note — are the link and, when it applies, the UTM query. These exist so the user can copy/paste them straight into the ad during setup.

**Link (always, when the destination is a landing page):** repeat the landing page URL the user provided, exactly as they gave it, in its own code block. If no landing page has been defined yet, ask for the destination as described in Step 6 instead of guessing a URL; for an instant form, name the form in place of the Link block and leave out the UTM query. Do not append the UTM query to it — the two stay in separate blocks. If the user gave more than one URL, repeat the one the ads are meant to send traffic to; if that's unclear, ask.

**UTM query (Meta only):** include this block ONLY if the user specified that the ads are for Meta (they said Meta, Facebook, or Instagram ads). If the user said the copy is for another platform — Google, TikTok, LinkedIn, etc. — or did not specify a platform, leave the UTM query out entirely and do not mention it. When it is included, output it verbatim, character for character, in its own code block. Do not URL-encode it, add a leading "?", fill in the {{ }} placeholders, or change any parameter:

````
## Link

```
[landing page URL exactly as the user provided it]
```

## UTM Query

```
utm_source={{site_source_name}}&utm_medium=paid_social&utm_campaign={{campaign.name}}&utm_content={{adset.name}}_{{ad.name}}&utm_placement={{placement}}
```
````

## Step 6: Build the Ads in Meta Ads

Writing the copy is not the end of the job. When the ads are for Meta and the user supplied the media (videos or images), build the ads rather than leaving the user to paste the copy into Ads Manager. Use the Meta MCP that connects to Meta's API directly (not Windsor.ai).

If the user named the ad set and the destination, go straight on after delivering the copy. If they did not, ask which ad set (and which campaign, if the name is ambiguous) in one short question. Skip this step only when the user says they want copy only, the ads are not for Meta, or there is no media to build with.

### Destination: the user defines it

Every ad needs a destination, and the user decides what it is. Never assume one, and never silently reuse the link from the ad set's existing ads.

- If the user supplied a landing page URL for the ads, use it exactly as given. The client's website given for scanning in Step 1 is not automatically the landing page; confirm it if that is the only URL in the conversation.
- If no destination was supplied, ask before building anything, in one short question:

```
Where should these ads send people?

1. A landing page — send me the URL
2. An instant form — tell me which form
3. Something else (Messenger, WhatsApp, calls, etc.)
```

  If the ad set's existing ads share a link, mention it as an option the user can pick, but do not use it without their say-so.
- **Landing page:** use the URL as the link and apply the UTM query as URL parameters.
- **Instant form:** check that the ad set is set up for instant forms. Use the form the user names; if they do not name one, ask which existing form to use. There is no landing page link or UTM query on an instant-form ad, so leave both out of the build and replace the Link block with a line naming the form. If the ad set is built for website conversions instead, say so and ask how to proceed rather than building a mismatched ad.
- **Something else:** check the ad set supports that destination, then ask for whatever it needs. If the connector cannot build that destination, say so and hand back the copy.

### Settings on every ad (non-negotiable)

These apply to every ad built, whether or not the request repeats them:

1. **All Advantage+ creative enhancements OFF.** Opt out of every creative feature, including the defaults (Relevant comments / `inline_comment`, `enhance_cta`, `image_brightness_and_contrast`) and `advantage_plus_creative` itself.
2. **Related Media OFF.**
3. **Multi-Advertiser Ads OFF.** Set `contextual_multi_ads` to `{"enroll_status":"OPT_OUT"}` on the creative. Set it when the creative is first built; adding it afterwards means replacing the creative and a second review.
4. **Site links, website summary, featured offering, brand and similar add-ons OFF.**

Read the ad or creative back and confirm each one. If a setting cannot be set or read through the API (Related Media has not been visible by name), say so plainly and tell the user to check that one toggle in Ads Manager. Never report a setting as off unless the read-back shows it.

### Build steps

1. **Locate the ad set.** Find the client's ad account, then the ad set by name. "The active campaign" means the match whose campaign is actually delivering; several campaigns often hold a near-identical ad set name. If more than one active match remains, ask.
2. **Mirror the existing ads.** Read two or three recent ads in that ad set and reuse their Facebook Page, Instagram account, call-to-action button and ad naming convention (for example `Video - <Title>`), unless told otherwise. The destination comes from the user (see "Destination" above), not from the existing ads. Do not copy their enhancement settings; the settings above always win.

   **New or empty ad set, or anything missing:** if the ad set has no ads to mirror, or the existing ads do not settle one of these, do not guess. Ask for everything missing in one batched question, listing the options you can see in the account where possible:

   ```
   This ad set has no existing ads to match, so I need a few things:

   1. Facebook Page to run the ads from
   2. Instagram account (or "none")
   3. Call-to-action button (Learn More, Get Quote, Sign Up, etc.)
   4. Ad naming convention (or "use the video/image titles")
   ```

   Ask only for what is actually missing, and wait for the answers before creating anything.
3. **Media.** Check whether the media is already in the ad account library. Otherwise upload it; if a direct upload is blocked, open the Meta upload panel so the user can choose the files, then continue from the IDs they send back. A video must show status `ready` before it is used.
4. **Create.** Build each creative with all 5 primary texts, 5 headlines and 5 descriptions, the link, the button, the UTM query as URL parameters, and every setting above. Then create the ad in the ad set. New ads are staged as drafts or paused; nothing goes live at this step.
5. **Verify.** Read back text variants, link, URL parameters, enhancements, Multi-Advertiser Ads and validation errors.
6. **Publish only on approval.** Report what was built and what could not be verified, say whether the ads will start delivering as soon as they are published (active ad set and campaign), and ask before publishing. After publishing, read the live ads back and report their real status (for example active, in review).

If a required setting was missed on an ad that already exists, stage a corrected creative on that ad instead of creating a duplicate.

## Primary Text Style Notes

The primary texts should read like a copywriter wrote them, not like a feature list.

- Lead with the hook. The first line has to earn the tap on "...more".
- Use line breaks and whitespace for pacing on mobile — no dense blocks.
- Vary the 5: e.g., a short punchy one, a pain-led one, a benefit/aspiration one, one that leans on real proof (only if the site has proof), and one that names the offer plainly.
- Keep every claim traceable to the website or transcript.
- No CTA line at the end. Close on the last real point, not on "call", "learn more", a phone number, or a link.

## Guardrails (Non-Negotiable)

1. **No invented features, discounts, guarantees, prices, statistics, testimonials, deadlines, or capabilities.**
2. **No assumed urgency or scarcity** unless a grounding source states a real deadline.
3. **No fabricated comparisons or superlatives** ("#1", "best in [city]") unless the site substantiates them.
4. **Every claim traces back to the prompt, the website, the creative, or the transcript.**
5. **If it isn't grounded, omit it.** Don't fill the gap creatively.
6. **Respect the character limits.** Over-limit headlines and descriptions get cut off in-platform, which wastes the client's impressions.
7. **No CTA in the copy.** No calls to action, phone numbers, or links in any primary text, headline, or description.
8. **UTM query is Meta-only and verbatim.** Include it only when the user specified Meta ads, and never alter it.
9. **Every ad built has enhancements, Related Media and Multi-Advertiser Ads off**, confirmed by read-back, and nothing is published without the user's approval.

## Closing Note

After the 15 code blocks, add a short note flagging anything that limited the work — e.g., a page you couldn't access, missing proof that would have unlocked a social-proof angle, or a description you had to shorten. Offer to revise any specific line the user wants reworked.

Then finish with the Link block and, if the user specified Meta ads, the UTM Query block, as described in Step 5. Nothing comes after them.