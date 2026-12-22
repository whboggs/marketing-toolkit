# MTK Meta Ad Creation

A Claude skill that writes Facebook/Meta ad copy from a client's website and supplied creative, then builds the ads in a Meta Ads ad set.

## What it does

1. Scans the client's website and any creative you supply (video transcripts, ad graphics, existing copy, brand notes).
2. Writes 5 primary texts, 5 headlines and 5 descriptions per ad, each in its own copy/paste block. Every claim has to trace back to the site, the creative or your prompt.
3. Builds the ads in the ad set you name, staged as drafts.
4. Reads the ads back to check them, reports what it could not confirm, and publishes only when you approve.

For concept, angle or creative-brief requests it first fetches the MTK ad concepts framework from this repo: [`../mtk-ad-concepts/SKILL.md`](../mtk-ad-concepts/SKILL.md). If that fetch fails it says so and offers the standard copy set instead.

For any graphic it generates, it fetches the MTK Design Review skill from this repo, [`../mtk-design-review/SKILL.md`](../mtk-design-review/SKILL.md), builds to its checks and runs them on the result. Creative you supply is not reviewed unless you ask.

## Requirements

- Claude with skills enabled.
- A Meta Ads connector that talks to Meta's API directly and can create ads. Without one, the skill still writes the copy but cannot build the ads.
- The ad media (videos or images) and an existing ad set to build in.

## Install

Add the skill to Claude from `SKILL.md` in this folder. To package it for upload, zip this folder with `SKILL.md` inside it and rename the zip to `mtk-meta-ad-creation.skill`.

## Use

Ask for the ads in plain language, for example:

- "Write Meta ads for these 2 videos, then create them in the [ad set name] ad set."
- "Create Facebook ads for [client] from this site: [url]."
- "Give me ad concepts for [client]." (fetches the concepts framework first)

Give it, or expect to be asked for:

| Input | Notes |
|---|---|
| Client website | Scanned for real product info, offers and proof |
| Creative | Video transcripts, images, existing copy or brand notes |
| Ad set | The ad set to build in; it asks if the name is ambiguous |
| Destination | A landing page URL, an instant form, or something else. It asks if you do not supply one and never assumes it |

If the ad set is new or empty, it also asks for the Facebook Page, Instagram account, call-to-action button and ad naming convention, since there are no existing ads to match.

## Defaults built into the skill

These are fixed in `SKILL.md`. Edit that file if your account works differently.

- **Copy:** exactly 5 primary texts, 5 headlines (40 characters or fewer) and 5 descriptions (25 characters or fewer). No call to action, phone number or link in the copy; the ad's button handles that.
- **Ad settings:** all Advantage+ creative enhancements off, Related Media off, Multi-Advertiser Ads off, and site links, website summary and similar add-ons off.
- **URL parameters:** landing-page ads get this query, verbatim:

  ```
  utm_source={{site_source_name}}&utm_medium=paid_social&utm_campaign={{campaign.name}}&utm_content={{adset.name}}_{{ad.name}}&utm_placement={{placement}}
  ```

- **Publishing:** nothing goes live without your approval.

## Known limits

- **Related Media** has not been readable by name through the Meta connector. Check that toggle on each ad in Ads Manager.
- **Draft behaviour** was observed on one ad account. Other accounts may create ads paused instead of as drafts.
- **Image ads** are covered by the instructions but have only been run end to end with video ads.
- **Special ad categories** (housing, credit, employment) and health claims have no special handling.
- **Campaigns and ad sets** are not created by this skill. It builds ads inside an ad set that already exists.
- The skill names Windsor.ai as a connector not to use. Remove that line if it does not apply to you.

------
Developed by William Boggs | https://whboggs.com
© 2026 William Boggs
