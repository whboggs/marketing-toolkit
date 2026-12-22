---
name: "mtk-design-review"
description: "Reviews ad graphics and other marketing designs and writes specific feedback that is ready to send to the designer: what works, what to change, why, and the exact fix. Use whenever someone shares an ad graphic, a set of ad sizes, a social creative, a banner or another marketing design and asks for feedback, a critique, a review, \"thoughts\", \"what would you change\", or whether it is ready to publish. Covers hierarchy, color use, spacing, headline and CTA clarity, whether the image matches the copy, placement safe zones and consistency across sizes."
---

# MTK Design Review

Reviews a marketing graphic the way a paid media lead would before it goes live, and writes feedback the designer can act on without asking a follow-up question.

It is built for ad graphics first, Meta placements in particular. The core checks apply to any marketing design, so it also covers landing pages, emails and print pieces at the level of message, hierarchy, color and spacing.

## What every point of feedback needs

Each point has three parts, in this order:

1. **What you see**, tied to a specific graphic and element: "on the two Story sizes, the product sits in the bottom tenth of the frame."
2. **Why it matters** to the person scrolling past: "that is where the caption and button sit, so it will be covered."
3. **The change**, concrete enough to make without a second conversation: "move it up so it clears the bottom 35%."

A point that stops after part 1 or 2 is not finished. "The hierarchy feels off" gives a designer nothing to do. "The eye lands on the second line first, so set the headline at one size" does.

When the change is new wording, write the wording and say what it replaces. When it is a move, give the direction and roughly how far. When it is a cut, say what should use the space it frees.

The same standard applies to every sub-bullet. Each one has to make sense read on its own, because a designer works through feedback one line at a time.

## Workflow

### Step 1: Work out what you are looking at

- **The medium.** For an ad graphic, read `references/ad-graphics.md` before running any checks. It holds the checks that only apply to ads (logo, buttons inside the graphic, safe zones, consistency across sizes) and the placement specs they depend on. For anything else, see "Other media" below.
- **Where it will run.** If the user has not said, assume Meta paid placements (Facebook and Instagram feed, Stories and Reels) seen on a phone, and say so in a note to the user after the feedback.
- **The set.** When several graphics arrive together, work out which are sizes of the same concept and which are different concepts. Use the labels on the sheet if it has them. Otherwise refer to each graphic by its headline and size.

Do not hold the review for missing context. Ask first only when you cannot tell what the piece is for at all. Otherwise review on stated assumptions.

### Step 2: Take inventory

These are working notes, not output.

- Read every word: headline, small print, chips, button labels, and who any quote is attributed to. If something is too small to read and you can run code, crop and enlarge that part of the image before deciding what it says. Keep this quick: enlarge only what you cannot read, not the whole sheet.
- List the elements and count them.
- Note the colors in the designed parts, not the photo: which one covers the most area, which comes second, and each place an accent color appears.
- Note the image: its subject, where the subject sits in the frame, any bright spots, where text overlaps it, and whether it shows what the headline talks about. If there are people, note where their eyes point and which way their bodies face, relative to the text and the call to action.

### Step 3: First-glance test

Before the checks, answer three questions as someone who sees the graphic for one second in a feed:

1. What do I see first, second and third?
2. What do I think is being sold?
3. What am I supposed to do?

The gaps between those answers and what the graphic is meant to say are usually the most important feedback. The checks below explain each gap and say how to close it.

### Step 4: Run the checks

Run the core checks on everything, then the checks for the medium.

### Step 5: Write the feedback

Follow "Writing the feedback" below.

## Core checks

Each check gives the rule, when to flag it, when to leave it alone, and what to recommend. Numbers given as "about" are rules of thumb, not specifications.

### 1. Element count

Keep each graphic to 3 to 5 elements. Someone scrolling gives a graphic a second or two, and every extra element lowers the odds that any one of them registers.

An element is anything the eye has to stop on separately: the main image, a logo, the headline (all of its lines count as one), a subhead or paragraph, a button, a badge or price flag, a row of chips or icons (the row counts once). Background texture does not count unless it competes for attention.

- **Flag when** there are more than five, or two elements say the same thing.
- **Leave it when** there are fewer than three. An image and a headline can be a complete ad. Do not suggest additions to reach three.
- **Recommend** what to cut and what the freed space is for, usually a larger headline or button. Cut in this order: anything the placement already shows (for ads, see the ad checks on logos and buttons), paragraph text, secondary badges and chips, then fold the subhead into the headline.

On a web page, count per section, not per page.

### 2. Spacing and grouping

Space tells the eye what belongs together. Related items sit close and unrelated items sit apart. So a logo should be farther from the headline than the headline is from its subhead, and a button should stand far enough apart to draw its own attention.

- **Flag when** the gap between unrelated elements is the same as or smaller than the gap between related ones (a logo tight against the headline, a button tucked under a paragraph); every gap is equal, so the layout reads as a list; an element crowds the edge of the canvas or another element.
- **Recommend** in ratios, which a designer can apply at any size. The gap between groups should be about twice the gap inside a group ("make the space above the button about double the space between the headline and subhead"). The outer margin should be at least as large as the gap between groups.

### 3. Color use: balance, contrast and the accent

Color does two jobs. It sets how calm or busy the design feels, and it tells the eye where to go. Check both.

**Balance: the 60/30/10 rule.** Look only at the designed parts of the graphic: backgrounds, panels, shapes, type, buttons and the logo. Leave photos and illustrations out. A balanced palette gives its colors three roles:

- a **dominant** color on about 60% of that area, usually the background or main panel
- a **secondary** color on about 30%, usually the type or a second panel
- an **accent** color on about 10%, saved for what has to stand out

Estimate by eye; this does not need measuring. Near-identical shades count as one color. Black, white and gray count when they cover real area (a white background is the dominant color), but a thin rule or a line of fine print does not.

The numbers describe a shape, not a target to hit. One color clearly leads, one clearly supports, and the accent is the smallest share by a clear margin. A split of 75/20/5 passes, because the shape holds.

**Direction: where the loudest color goes.** The brightest color and the strongest contrast on the canvas pull the eye first, so they belong on the most important elements. A white button on black is the brightest thing on the canvas. A yellow button on navy is the strongest contrast. A vignette makes one part of a photo the brightest thing in it. The accent's job is to make the call to action pop.

Squint test: picture the graphic blurred, or at thumbnail size. The one or two things that still stand out should be the main message (or the subject of the image) and the action.

- **Flag when**
  - no color leads: two colors share the designed area about equally
  - the accent covers much more than a tenth, as with an accent-colored headline or panel. An accent that is everywhere stops standing out, and the call to action has nothing left to pop with.
  - more than three colors each take a noticeable share of the designed area, so they all compete
  - the accent is on something other than the action, or in several places at once (a button, the logo, icons, one line of the headline)
  - the call to action is in the dominant or secondary color, or its color is too close to what sits behind it, so it blends in
  - bright spots in the photo (a lamp, a window, sky) pull attention from the subject or the text
- **Leave it when** the shape holds, whatever the exact numbers. Also leave the balance alone when the designed parts use only two colors, such as white type and one button color over a full-bleed photo. There is nothing to balance there, so just check that the accent is on the action.
- **Recommend** by naming each color's role and the change: "navy stays the base, white carries the type, and yellow moves off the headline and onto the button only." One accent color, pointed at the action: let the headline win on size in a neutral color (white or black) and give the accent to the button. With no button, put the accent on the one to three words that carry the message (check 5). Darken or crop out bright spots that compete. When you flag the balance, give your rough estimate of the split, so the designer can see what you saw.

### 4. Hierarchy

Work out the most important part of the message or imagery, then check that it is also the most prominent thing on the canvas.

Rank the elements twice. First by visual weight: what you notice first, second and third, from size, weight, color, position and what overlaps what. Then by importance to the viewer:

1. the hook: what this is and why it matters to me
2. the image or proof that makes it real
3. the action
4. supporting detail
5. the brand mark

The two lists should match.

- **Flag when** they do not match (a logo or decorative element outranks the hook, or detail outranks the action); two elements tie for first, so there is no entry point; the most important content is small, low on the canvas or partly hidden behind another layer.
- **Recommend** which element should lead and how: larger, higher, in front, or by shrinking or removing what competes with it. Prefer the smallest change that fixes the order.

### 5. Size and color changes inside a headline

A change of size or color inside one phrase tells the reader that part matters more. If that is not true, the change is noise, or it sends the eye to the wrong words.

Two tests:

- Read only the emphasized words, the bigger or colored ones. Do they carry the message on their own?
- Read only the de-emphasized words. Is anything essential there: the audience call-out, the offer, the "don't" in "don't wait"? The eye goes to the biggest line first and often never goes back up, so a line that sits above a dominant line tends to be skipped.

- **Flag when** lines of one phrase are sized to fill a box, so the short line ends up huge and the long line small; the emphasis lands on words that do not carry the message; the essential words are the de-emphasized ones; a headline is split so evenly between two colors that nothing is emphasized; one headline uses more than two sizes or colors.
- **Recommend** setting the headline at one size and one color so it reads as a single statement. If emphasis is worth keeping, move it to the one to three words that carry the message, or make the first line the dominant one so reading order and emphasis agree. Anything that is not meaningfully different should match the rest.

### 6. The strongest message leads

Compare the headline with the smaller text. If the subhead or paragraph makes a more powerful point than the headline, it should be the headline, because most viewers only read the largest line.

Stronger means more specific (it names the viewer's actual situation, a number or a concrete result), more direct (it states the benefit and does not hint at it), or more personal (a real story in a real voice). Swap test: could a competitor run this headline unchanged? If they could, and could not run the small text, the small text is the stronger message.

- **Flag when** the headline is general or clever and the specifics are in small text.
- **Recommend** the new headline, written from the small text and cut to headline length (about ten words or fewer). Say what happens to the old headline: dropped, or kept as a short lead-in. Keep the facts exactly as stated.

### 7. The headline says what is being sold

Cover everything except the largest text. Could a stranger name the product or service?

Do not count on the image to do this. A photo of a house could be selling a builder, a roofer, an agent, a lender or an insurer. Do not count on a logo or small print either. They are the last things read.

Pointing at the general territory is not enough. "Solid From the Ground Up" suggests construction of some kind, but an architect, a remodeler and a concrete supplier could all run it. The viewer should know the specific thing for sale.

- **Flag when** the large text would work unchanged for a business in another industry.
- **Leave it when** the product or service is named in the headline, or in another prominent line the viewer cannot miss. A large button that reads "Book My Furnace Tune-Up" does the job.
- **Recommend** the smallest edit that adds the product or service, written out: "Built to Last a Lifetime" becomes "Decks Built to Last a Lifetime."

### 8. Wording that can be read the wrong way

Reread every line three ways: as a skeptic, as someone who saw only that line, and as someone looking for a reason to distrust the brand.

Look for:

- lines where it is unclear who did what, especially "we" and "our" in a story or testimonial. A line about a bad first experience can read as the brand's own failure.
- a problem described so vividly that the brand seems to be its cause
- fear or blame aimed at the viewer
- double meanings
- a claim that sounds like a guarantee the business may not intend

Before rewording a quote, check who it is attributed to (a customer, the founder, the brand) so the rewrite stays in that person's voice.

- **Flag when** a reasonable person could take the line to mean something that reflects badly on the brand or on the viewer.
- **Recommend** by quoting the line, stating the unintended reading in plain words, and writing the replacement. If the fix depends on a fact you do not have, say what needs confirming.

### 9. Call to action

The viewer should know what to do next and what they will get.

- **Clear:** one action, named specifically. "Get My Deck Quote" beats "Learn More."
- **Easy to find:** it stands out in the squint test (check 3) and has space around it (check 2).
- **Matches:** it delivers what the headline promised. A headline about price followed by "Start a Conversation" breaks the thread. "See My Price" keeps it.

- **Flag when** there is no clear next step anywhere and the message does not imply one; two different actions compete; the label is generic while the headline is specific; the action is styled like body text.
- **Leave it when** the headline itself makes the next step obvious and the placement supplies the button. For ads, a button inside the graphic is often optional; see the ad checks.
- **Recommend** the reworded label and the styling change that makes it findable: accent color, size, space.

### 10. Small text has to earn its place

A paragraph belongs in the graphic only if it is both prominent enough to be read and strong enough to be worth reading. Take these questions in order:

1. Is it the strongest message on the canvas? Then promote it (check 6).
2. Does it add something the headline and image do not: proof, a specific, a condition of the offer? If not, cut it.
3. Can it be read at real size (check 11)? If not, cut it down to one short line at a readable size, or move it out of the graphic.

- **Flag when** a paragraph restates the headline, runs past two short lines, or is too small to read where the piece will be seen.
- **Recommend** what happens to each part: promoted to the headline, shortened to a single line, moved out (for ads, to the caption), or cut. Say what the freed space is for.

### 11. Readable at real size

Judge the piece at the size and in the conditions people will see it. For most marketing design that is a phone at arm's length, often at low brightness or outdoors.

- **Text:** supporting text that looks fine on a designer's monitor can be unreadable on a phone. For graphics shown at phone width, use the character test in `references/ad-graphics.md`. For web pages, check the mobile layout.
- **Imagery:** night scenes, dark interiors and low-contrast photos lose their detail on a dimmed screen. If you have to look closely to make out the subject, a phone user will not make it out at all.

- **Flag when** supporting text is too small for the viewing size; the subject of the image is hard to make out; text and its background are close in brightness.
- **Recommend** a minimum size for the text or fewer words to make room for it, and lifted exposure and contrast on dark imagery so the subject reads at a glance.

### 12. Text over imagery

Text needs a calm, even area behind it.

- **Flag when** text sits on a part of the image with detail, mixed light and dark, or a brightness close to its own; text is readable in one size and lands on a busy area in another after re-cropping; thin or light type sits directly on a photo.
- **Recommend**, in this order: move the text to a calm area of the image (sky, wall, shadow); put a solid or gradient panel behind it; darken or blur the image behind it; then heavier or larger type if it is still needed. A drop shadow or outline alone rarely fixes it.

### 13. Flaws in the imagery

Generated and heavily edited images often carry small errors. A viewer who spots one stops trusting the ad, and the client will spot it eventually.

Look closely at:

- hands, faces and teeth
- lettering inside the image: signs, labels, plates, packaging
- repeating patterns that warp or melt: shingles, brick, fences, tile
- structure and physics: stairs, doors and railings that go nowhere, shadows that point different ways, liquids with no source or landing, reflections that do not match
- objects merging into each other
- the product itself shown wrong: the wrong number of parts, a logo that is almost right
- the same scene looking different between sizes of one concept

- **Flag** only what you can see. Say where it is, and say "looks like" when you are not sure. Describe the flaw; do not announce that an image is AI-generated, which is beside the point and may be wrong.
- **Recommend** retouching or regenerating that area, cropping it out, or swapping the image. If an image that looks generated is presented as the client's real work, product or customer, raise that with the user as a question. It is a trust issue more than a design one.

### 14. The image backs up the words

People take in the picture before they read. If the picture is about something other than the headline, the ad spends its one second on a mismatch.

Test: cover the text and say in a few words what the image shows. Then read the headline. Is the image a picture of that, or only of the general category?

- **Flag when** the headline names something specific (a person, a place, a feature, a problem) and the image shows something else, or only the category; the image shows a different scale or stage of the story than the words (a flooded basement under a headline about one small leak); the subject the copy needs is in the frame but too small to read as the subject (a house that is mostly sky and driveway); one image could sit under any headline in the set and nobody would notice.
- **Leave it when** the image shows the product in use or the result the copy promises, even if it is not literal. A mood image is fine when the image and the headline together still say one thing.
- **Recommend** in three beats: what the image shows, what the copy names, and the picture that would close the gap. "A living room at night shows nothing the copy names. A technician at the furnace, or the van in the driveway, would carry 'same-day repair.'" If a tighter crop of the current image would do the job, say so, because it is the cheaper fix. If the image is the stronger half, change the headline to match it. Name the kind of picture, not a specific photo you cannot know the client has. For ads, the replacement still has to be one image per concept across sizes (ad check A4).

### 15. People look and face the right way

Viewers follow a person's eyes and body. Someone looking at the camera holds the viewer's attention, and someone looking at the text or the button passes it along. Someone looking or turned out of the frame sends it off the ad.

When a person is in the design, both of these should hold:

- **Eyes:** looking at the camera (the viewer), or toward the text or call to action. Nowhere else.
- **Body:** facing toward the text. Judge it by the chest and shoulders, separately from the eyes. Eyes on the camera do not make up for a body turned away from the text.

- **Flag when** the eyes point at anything other than the camera, the text or the call to action; the body is turned away from the text, or toward the near edge of the frame; it works in one size and breaks in another because the text moved to the person's other side.
- **Leave it when** the text implies leaving or escape ("Get out of the 9-to-5", "Leave the city behind"), so facing away acts out the message. This is the only exception. A candid or lifestyle photo is not one.
- **Recommend** the cheapest change that fixes it: move the text to the side the person already faces; mirror the photo, after checking for lettering, logos, plates or anything else that would read backwards; or swap or regenerate the image, stating the eye line and body direction ("shoulders turned toward the headline on the left, eyes on the camera"). If only the eyes or only the body is wrong, say which.

## Other media

| Medium | Also read | What is covered |
|---|---|---|
| Ad graphics: social and display | `references/ad-graphics.md` | Core checks plus six ad checks. Specific numbers for Meta placements; other platforms by principle. |
| Landing pages, emails, print | Nothing yet | Core checks only. |

When reviewing a medium with no module, say in one line that the review covers message, hierarchy, color and spacing, and does not cover medium-specific issues such as responsive behavior, accessibility, load time or deliverability.

## Writing the feedback

Use this shape:

```
[One or two sentences on what is working and worth keeping. Be specific.]

- **[Short label]:** [what you see and where] [why it matters] [the change]
- **[Short label]:** ...

[Optional, and separate from the feedback: up to three short notes for the user, not the designer.]
```

How to fill it in:

- **Give the feedback itself, ready to forward.** No preamble about how the review was done and no recap of the checks. The user should be able to paste it to the designer as it stands.
- **Open with what works.** Name the concept, the format or a line that should survive the revisions, so the designer knows what not to change. Keep it true. If nothing stands out, skip the opener; do not invent praise.
- **Order by impact on what a one-second viewer takes away.** First, key content that will not be seen: covered by the app, cropped out, or too dark to make out. Second, the message: the big text does not say what is being sold, the strongest line is buried, a line can be misread, or the image shows something other than what the words say. Third, where the eye is drawn: color balance and the accent, emphasis, hierarchy, which way people look and face, the action. Then consistency across the set. Supporting text, spacing, element count and the logo come last.
- **Keep it to what matters.** Three to six points is typical. Past that, the important ones get lost, so combine related points and drop the nitpicks. If nothing needs changing, say so in a sentence. Do not invent problems to fill the list.
- **Keep each point short.** Two to four sentences: what you see, why it matters, the change. A whole review usually runs 150 to 350 words. A point that needs more is either two points or is carrying detail the designer does not need. Go longer only when the user asks for depth.
- **One point per issue, not per graphic.** When the same issue shows up on several graphics, say it once and list which ones.
- **Show the pattern, not every instance.** When one fix applies to many graphics, write two or three of the rewrites to show it and name the graphics it applies to. Offer the rest; do not write a new line for every graphic unasked.
- **Never leave a rewrite as a bare quote.** Name the graphic, the element and the action: "Graphic 3: replace the paragraph with one line, 'We price salt air, wind load and setbacks up front.'" A quote on its own is not feedback. The designer cannot tell whether it is a new headline, a caption or a comment, or what it is supposed to replace.
- **Write in the first person and be direct.** "I'd cut the paragraph." "I'd keep the headlines white and make the button yellow." State each change as a recommendation with its reason attached. A change phrased as a question ("could we...?") is easy to skip past.
- **Stay inside the concept.** The job is to make this design work, not to pitch a different one. If the concept itself is the problem, say that in one point.
- **Leave taste out.** A font or color choice is worth a point only when it causes one of the problems in the checks.
- **Do not invent facts in a rewrite.** Use only claims that are already in the graphic or that the user gave you. If a rewrite depends on something you do not know, give it with the assumption stated, or ask.
- **Do not list the checks that passed**, unless a full audit is requested.
- **Keep notes to the user out of the feedback.** Anything only the user can settle goes after the feedback, under a line such as "For you, not the designer:". That covers an assumption about placements, a claim or approval to confirm, and anything you could not check. Three short notes at most. Everything above that line should be clean to forward.

**Full audit.** If the user asks for a "full audit" or a "checklist", add a table after the feedback with every check, a verdict (Pass, Flag or N/A) and a short note.

## Worked examples

`references/examples.md` has two reviews in the voice and structure to aim for. Read it the first time you write feedback in a conversation. The examples show format, tone and how much to say. They are not a list of things to find: every point has to come from the graphic in front of you.

## Limits

Work within these. Mention one only when it affected the review, and then as one of the notes to the user, not as a point of feedback.

- **Sizes and positions are estimates.** Give them as rough fractions or approximate pixels on the standard canvas ("the bottom 15% or so", "above roughly y=1250 on a 1080×1920"). Do not claim to have measured.
- **Contact sheets shrink everything.** When several graphics share one screenshot, small text looks worse than it is. Judge text against the width of its own graphic, not against how readable it is in the screenshot.
- **If you cannot see it, say so.** When fine print cannot be read or the image is too small to inspect for flaws, say that and ask for the full-size file. Do not guess.
- **You cannot see what surrounds the piece when it is published:** the caption, the platform's button, the landing page. If the user supplied them, use them. If not, state what you assumed.

## Adding to this skill

- **A new check:** add it under the right heading with the same parts: the rule, flag when, leave it when, recommend. A check with no "recommend" produces feedback nobody can act on.
- **A new medium:** add `references/<medium>.md` with its own checks, and add a row to the "Other media" table.
- **A new worked example:** add it to `references/examples.md`. Keep client names and client copy out of it.
