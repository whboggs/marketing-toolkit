# MTK Skill Catalog

The skill files in this repo, for the MTK Marketing router skill (`mtk-marketing`) to pick from. It fetches this file from the `main` branch, so keep it at `claude/INDEX.md`.

Only skill files are listed. Everything else (scripts, GTM tags, pixel snippets, form listeners, `formulas.md`) is found from the repo's file list.

## Routing notes

Apply these before comparing a request with the entries.

- **Ads or ad copy, with no mention of concepts:** use `mtk-meta-ad-creation`. "Create Facebook ads", "write Meta ad copy" and "I need ads for [client]" all go here.
- **Concepts, angles, imagery ideas or a creative brief:** use `mtk-ad-concepts`. If the user also wants the ads built, start with `mtk-ad-concepts`, then use `mtk-meta-ad-creation` for the build.
- **Feedback on a graphic that already exists:** use `mtk-design-review`.
- **Generating a graphic for a Meta ad:** use whichever Meta ad skill fits the request. Both load `mtk-design-review` as reference material.
- **Google Ads:** no skill here covers it. Do not adapt a Meta skill to it. Check the file list for resources instead.
- **Evaluating ad performance:** no skill here covers it. Check the file list for reference material, `formulas.md` in particular.

## Skills

### mtk-meta-ad-creation

- **Path:** `claude/claude-skills/mtk-meta-ad-creation/SKILL.md`
- **Type:** workflow
- **Trigger:** automatic
- **Use when:** the user wants Facebook/Meta ad copy written from a client's site or creative, or wants ads built in an existing Meta ad set.
- **Example requests:** "Create Facebook ads for [client]", "Write Meta ad copy from this site", "Write ads for these 2 videos and create them in the [name] ad set"
- **Not for:** ad concepts or creative briefs, creating campaigns or ad sets, Google Ads

### mtk-ad-concepts

- **Path:** `claude/claude-skills/mtk-ad-concepts/SKILL.md`
- **Type:** workflow
- **Trigger:** automatic
- **Use when:** the user wants several distinct Meta ad concepts, angles, imagery ideas or a creative brief, from product information they supply.
- **Example requests:** "Draft Meta ad concepts for [product]", "Give me ad angles for [client]", "Need a creative brief for [client] Meta ads"
- **Not for:** a plain set of ad copy, building ads in Meta, Google Ads

### mtk-design-review

- **Path:** `claude/claude-skills/mtk-design-review/SKILL.md`
- **Type:** workflow
- **Trigger:** automatic
- **Use when:** the user shares an ad graphic, a set of sizes or another marketing design and wants feedback, or asks whether it is ready to publish.
- **Example requests:** "Give me feedback on these ad graphics", "Review this creative before I send it back to the designer", "Are these ready to publish?"
- **Not for:** writing ad copy, evaluating ad performance

### mtk-attribution-setup

- **Path:** `mtk/mtk-attribution-setup-claude-skill/mtk-attribution-setup-claude-skill.md`
- **Type:** workflow
- **Trigger:** automatic
- **Use when:** MTK Attribution is being installed on a site, wired into a form or CRM, fixed, or brought up to date.
- **Example requests:** "Set up MTK Attribution on [client]", "What fields do I add to this form?", "The attribution fields are coming through empty"
- **Not for:** other tracking work, such as GTM tags, pixels and form listeners, which is found from the file list

## Keeping this current

When a skill file is added, moved, renamed or removed, update its entry here in the same commit. An entry has these fields:

- **Path:** from the repo root.
- **Type:** `workflow` (steps to follow) or `reference` (loaded alongside a workflow).
- **Trigger:** `automatic`, or `explicit` if it should run only when the user names it.
- **Use when**, **Example requests** and **Not for:** what the router matches a request against. If two entries could match the same request, add a routing note that says which one wins.

------
Developed by William Boggs | https://whboggs.com
© 2026 William Boggs
