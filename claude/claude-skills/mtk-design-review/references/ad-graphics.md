# Ad graphics

Read this before reviewing any ad graphic. It adds the checks that only apply to ads and the placement specs those checks depend on. Run these after the core checks in `SKILL.md`.

- A1. Logo
- A2. A button inside the graphic
- A3. Detail belongs in the caption
- A4. One image per concept, across every size
- A5. Safe zones
- A6. Sizes for a phone feed
- Other platforms

## What surrounds an ad graphic

On social placements the platform adds things the designer does not draw:

- the advertiser's name and profile picture
- a caption (Meta calls it primary text), usually with a headline and description
- a call-to-action button, picked by the advertiser from a fixed list of labels

In feed placements these sit above and below the graphic. In Stories and Reels (9:16) they sit on top of it. Checks A1 to A3 exist because the graphic does not need to repeat what the placement already provides. Check A5 exists because the placement can cover what the designer did draw.

## A1. Logo

On social placements the brand name and profile picture appear right beside the creative, so a logo inside the graphic repeats them. The question is whether it earns the space it takes from the message.

- **Flag when** the logo is among the three most prominent things on the canvas; it sits at the top of the text stack, so it is read before the headline; removing it would let the headline or button grow meaningfully; on a 9:16 it sits in the top 14%, where the profile overlay covers it.
- **Leave it when** it is small, in a corner or footer, and clear of the headline group. Also leave it when it does a job nothing else does:
  - the graphic will also run where there is no profile header: display and programmatic banners, print, email
  - it is a second brand, not the advertiser's: a dealer ad showing the manufacturer, a partner or certification mark
  - the user says brand recognition is the goal
- **Recommend** removing it, or shrinking it and moving it to a corner inside the safe zone. Say what gets the space.

If the logo is the only thing on the canvas that says what the business does, fix the headline (core check 7). A logo is the last thing read.

## A2. A button inside the graphic

Meta placements show the advertiser's chosen call-to-action button, so a drawn button is not needed to make the ad clickable. It is worth keeping when it says something the platform button cannot.

- **Keep it when** the label names a specific action and outcome ("Schedule My Roof Inspection") that the platform's fixed labels ("Book Now", "Learn More") do not. That goes double when it is also the line that tells the viewer what is being sold (core check 7).
- **Flag when** it repeats a generic label the platform button already shows; it names a different action from the platform button the user says they are using; it takes space the headline needs; on a 9:16 it sits in the bottom 35%, under the real button.
- **Recommend** cutting a generic button and giving the space to the headline. For a specific one: make it the accent color (core check 3), give it room (core check 2), size its label to pass A6, and on a 9:16 keep it above the bottom 35%.

## A3. Detail belongs in the caption

An ad has a caption for detail, so the graphic does not need to carry it. For an ad, the default place for paragraph text is out of the graphic. Keep a supporting line only when the headline cannot stand without it, and then keep it to one line.

When core check 10 says a paragraph should leave the graphic, the recommendation for an ad is to move it to the caption. If the user has shared the caption, check whether the point is already there. If it is, the paragraph can simply be cut.

## A4. One image per concept, across every size

When a concept is delivered in several aspect ratios, every size should use the same image.

Why: the sizes run as one ad across placements. If the image changes with the size, a difference in results cannot be traced to the concept or to the placement, because both changed at once. It also stops someone who sees the ad in Stories and then in Feed from recognizing it as the same ad.

The same image means the same photo or scene and the same subject, re-cropped or extended to fit. Text can reflow. A different photo, a different scene, or a wide shot in one size and a close-up in another is a different image, even on the same theme.

- **Flag when** any size of a concept uses a different image, or the headline, copy or color treatment changes between sizes.
- **Recommend** which image to standardize on and which sizes to rebuild from it. The best candidate is the one whose subject survives every crop: subject near the middle, with room on all sides.

## A5. Safe zones

Two different things can hide key content. Overlays: the app draws its interface on top of the graphic. Cropping: the placement shows a different shape than the file.

Key content means the headline, the button, any face, the subject of the image, and anything required, such as offer terms or a disclaimer. Check the image's subject as carefully as the text; it is the part that gets missed.

### Overlays on 9:16 (Stories and Reels)

Meta's Ads Guide says to leave roughly the top 14%, the bottom 35% and 6% on each side free of text, logos and other key elements.

| On a 1080×1920 canvas | Keep clear | Because |
|---|---|---|
| Top 14% | about 270px | profile picture and name |
| Bottom 35% | about 670px | caption, button and other controls |
| Each side 6% | about 65px | edge controls and cropping on narrower screens |

That leaves a clear area of about 950×980 in the upper middle of the frame, from roughly y=270 to y=1250. It is not centered: the bottom zone is much deeper than the top. A subject or button in the bottom third will sit under the caption and button. Background can run to every edge.

Last checked against Meta's Ads Guide: December 2026. These percentages move when Meta changes the Stories or Reels interface, so re-check before quoting them to a client as current.

### Cropping

- Anything inside a centered square is safe from cropping on any placement.
- On a 9:16, keep key content inside at least the centered 4:5 area: the middle 1350px of a 1080×1920.
- Cropping matters when one file has to serve several placements. When a set already has a size for each placement group (1:1 or 4:5 for feeds, 9:16 for Stories and Reels, landscape for landscape placements), each file is shown whole and only the overlay rule applies. Do not flag left-aligned text on a landscape file for sitting outside the centered square when a square version exists.

The two rules overlap but are not the same. A centered square on a 9:16 runs down to about y=1500, which is 250px into the bottom overlay zone. On a 9:16, apply both: inside the centered 4:5, and above the bottom 35%.

- **Flag when** any key content on a 9:16 sits in the top 14%, the bottom 35% or the side margins; a file that has to serve several placements has key content outside the centered square.
- **Recommend** the element, the direction and the target ("move the button up so its bottom edge is above y≈1250"), or a different crop of the same image that puts the subject in the clear area.

## A6. Sizes for a phone feed

A feed graphic is shown at the width of a phone, so a 1080px-wide file appears at a bit over a third of its pixel size.

### Text: the character test

Estimate how many characters of a line would fit across the full width of the graphic at that text size. Count the characters in one line, then scale up by how much of the width the line covers. A 40-character line that spans half the width is an 80-character line.

| Characters across the full width | Roughly, on a 1080px-wide canvas | Verdict |
|---|---|---|
| up to about 50 | 45px and up | Comfortable |
| about 50 to 65 | 36 to 45px | Fine for a short supporting line |
| about 65 to 75 | 30 to 36px | Small. Flag it unless it is fine print. |
| over about 75 | under 30px | Most people will not read it. |

The minimum for supporting text is 36px on a 1080px-wide canvas. On any other canvas, scale it by width: 36px at 1080 wide is 64px at 1920 wide.

The pixel sizes are for a typical sans-serif; a condensed face fits more characters at the same size and is harder to read at it, which is why the test counts characters and not pixels.

The test works on width, so it holds for any aspect ratio. A landscape file (1920px wide) is shrunk the most, so its type needs nearly twice the pixel size of a square's to read the same.

It also works on a contact sheet, where every graphic is shown small. Judge the text against the width of its own graphic, never against how readable it is in the screenshot.

- **Flag when** supporting text lands in the bottom two rows of the table.
- **Recommend** a size in pixels on the designer's canvas ("bring the supporting line up to at least 36px on the 1080 canvas"), fewer words to make room for it, or moving the text to the caption (A3).

### Imagery: the dimmed-screen test

Phones are often at low brightness or in daylight. Dark, moody images lose their detail there. If the subject is hard to make out on your screen, recommend lifting the exposure and contrast until it reads at a glance.

## Other platforms

The reasoning in A1 to A6 holds on TikTok, LinkedIn, YouTube, Pinterest and display networks, but the overlay areas and button behavior are different and they change. Apply the principle, and look up the platform's current safe-zone spec before quoting numbers. Do not reuse Meta's percentages for another platform.

Display and programmatic banners have no profile header, no caption and no platform button. The logo and a button inside the graphic do real work there, so A1 to A3 reverse: flag a banner that is missing them.
