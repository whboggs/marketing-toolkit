# MTK Marketing

One Claude skill that stands in for the whole toolkit. It carries no workflows or resources of its own. On each request it reads this repo from the root: skill files are picked from the catalog at [`../../INDEX.md`](../../INDEX.md), and everything else (scripts, tags, templates, snippets, references) is found from the repo's file list.

Install it once. After that, every change made in this repo reaches everyone who has it installed, from their next conversation.

## What it does

1. Fetches the skill catalog (`claude/INDEX.md`) and the repo's file list from the `main` branch.
2. Matches the request to a workflow in the catalog, using its routing notes.
3. Checks the file list for scripts, tags, templates or references the task can use, and reads the folder's README before using them.
4. Follows the workflow, uses the resources, and says which ones it loaded.

It stops and asks, without doing the task, when:

- the catalog or a file it needs cannot be fetched,
- nothing in the catalog or the rest of the repo fits the request,
- two workflows or resources fit and nothing says which wins, or
- the catalog points outside this repo.

## Requirements

- Claude with skills enabled.
- Web access, so Claude can fetch files from this repo.
- Whatever the chosen workflow needs. Each catalog entry lists this under **Needs** (for example, a Meta Ads connector for building ads).

## Install

Add the skill to Claude from `SKILL.md` in this folder. To package it for upload, zip this folder with `SKILL.md` inside it and rename the zip to `mtk-marketing.skill`.

If you also have a toolkit workflow installed as its own skill, remove it. Otherwise both can trigger on the same request.

## Use

Ask in plain language, for example:

- "Build these Meta ads in the [ad set name] ad set."
- "Give me ad concepts for [client]."
- "Set up MTK Attribution on [client]'s Gravity Forms site."
- "Evaluate [client]'s ads."
- "Set up form tracking on this Elementor site." (no workflow; uses the listener in `wordpress/elementor/`)

## Adding or changing a workflow

Everything is done in this repo:

- **Change a workflow:** edit its file. No reinstall.
- **Add a script, tag or other resource:** add its folder with a `README.md`. No catalog entry needed.
- **Add a workflow:** add the file, then add an entry to [`../../INDEX.md`](../../INDEX.md). The steps are at the bottom of that file.
- **Move or rename a workflow file:** update its **File** path in the catalog in the same commit.

The one thing that needs a reinstall is a change to this folder's `SKILL.md`: the fetch steps, the stop rules, or the description Claude uses to decide when to trigger the skill. The description lists the kinds of task the toolkit covers, so a workflow in a brand-new area may need a line added there.

## Known limits

- **Trust:** anyone who installs this skill is letting this repo's `main` branch direct their Claude. The skill loads only from this repo and still asks before publishing, sending, deleting or spending.
- **Resources are matched by folder name, file name and README.** A folder with no README, or a vague name, is easy to miss.
- **Only catalog entries are followed as instructions.** Other files are treated as material to use.
- **Several fetches per task:** the catalog, the file list, then the files it uses. If GitHub cannot be reached, the skill stops.
- **Fetch tools differ.** Some return a summary of a page, not its text. The skill is told to treat that as a failed fetch.

------
Developed by William Boggs | https://whboggs.com
© 2026 William Boggs
