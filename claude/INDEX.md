# MTK Marketing Skill Catalog

The catalog of skill files for the `mtk-marketing` Claude skill. The skill fetches this file, matches the request to one entry below, then fetches that entry's file from this repo and follows it.

Only skill files need an entry here. Everything else in the repo (scripts, GTM tags and templates, pixel snippets, form listeners) is found by the skill from the repo's file list, starting at the root, and from each folder's `README.md`. Adding a folder with a README is enough to make it usable.

Editing this file or any file in the repo changes what the skill does for everyone who has it installed, from their next conversation. Nobody has to reinstall anything.

## Routing notes

- Match on what the request means, not on exact wording. The example requests are samples, not a complete list.
- **Meta ads, copy or build vs concepts:** writing ad copy and/or building ads in an ad set goes to `meta-ad-creation`. Concepts, angles, imagery ideas or a creative brief go to `meta-ad-concepts`.
- An entry with `Type: reference` is not a workflow. Load it alongside whichever workflow matches, or on its own when no workflow fits. A reference only needs an entry when it must be loaded every time for a kind of request; otherwise the skill finds it from the file list.
- An entry with `Trigger: explicit` is used only when the user names it or types its command. Never pick it from a loose match.

## Workflows

### meta-ad-creation

- **File:** `claude/claude-skills/mtk-meta-ad-creation/SKILL.md`
- **Type:** workflow
- **Use when:** the user wants Facebook/Meta ad copy written from a client's site and supplied creative, wants ads built in an existing Meta ad set, or both.
- **Example requests:** "build these Meta ads", "create Facebook ads for [client]", "write Meta ad copy", "make ads for [client]", "create these ads in the [ad set] ad set"
- **Not for:** concepts, angles or creative briefs (use `meta-ad-concepts`); Google Ads copy.
- **Needs:** a Meta Ads connector that can create ads, for the build step. Without one it still writes the copy.

### meta-ad-concepts

- **File:** `claude/claude-skills/mtk-ad-concepts/SKILL.md`
- **Type:** workflow
- **Use when:** the user wants Meta/Facebook ad concepts, angles, imagery directions, creative ideas or a creative brief from product information they supply.
- **Example requests:** "draft Meta ad concepts for [product]", "give me ad concepts for [client]", "I need ad angles for [client]", "creative brief for [client] Meta ads", "run the ad concept generator"
- **Not for:** building ads in Ads Manager; Google Ads concepts.
- **Needs:** product information for the client. No connectors.

### mtk-attribution-setup

- **File:** `mtk/mtk-attribution-setup-claude-skill/mtk-attribution-setup-claude-skill.md`
- **Type:** workflow
- **Use when:** MTK Attribution is being installed on, or wired into, a site or form: installing the tag, building the field map, adding or reusing hidden form fields, or fixing fields that come through empty.
- **Example requests:** "set up MTK Attribution", "install MTK on [client]", "what fields do I add to this form", "add MTK to Webflow / Wix / Gravity Forms / Elementor / GoHighLevel", "the attribution fields are coming through empty", "they already use Attributer", "create the MTK custom fields in GoHighLevel"
- **Not for:** general GTM or pixel tracking that does not involve MTK Attribution.
- **Needs:** web access to boggsmtk.com, which the workflow fetches for the current field list.

## Always-load references

### ad-formulas

- **File:** `formulas.md`
- **Type:** reference
- **Use when:** ad, ad set or campaign performance is being evaluated, analyzed, audited or reviewed, on Meta Ads or Google Ads.
- **Example requests:** "evaluate my ads", "analyze this ad set", "audit my campaigns", "how are my ads performing", "review [client]'s ad performance"
- **How to use it:** load it before any analysis and treat its definitions as the authority for every derived metric. If a metric the evaluation needs is not in the file, use the standard industry definition and say it is not from the reference.

## Adding a script, tag or other resource

No entry needed. Put it in its own folder with a `README.md` that says what it does and how to use it. Clear folder and file names are what the skill matches on.

## Adding a workflow

1. Put the workflow file in the repo. A `SKILL.md` in its own folder under `claude/claude-skills/` is the convention.
2. Add an entry above with these fields:
   - **File** (required): the path from the repo root.
   - **Type** (required): `workflow` or `reference`.
   - **Use when** (required): one sentence on what the request has to be about.
   - **Example requests** (required): a few phrasings a user would type.
   - **Not for:** nearby requests that belong to another entry.
   - **Needs:** connectors, files or access the workflow depends on.
   - **Trigger:** set to `explicit` for a workflow that should run only when named.
3. If the new entry overlaps an existing one, add a line to "Routing notes" saying which one wins.

If a workflow file is moved or renamed, update its **File** path here in the same commit. A path that no longer resolves makes the skill stop and report the failure instead of doing the task.

------
Developed by William Boggs | https://whboggs.com
© 2026 William Boggs
