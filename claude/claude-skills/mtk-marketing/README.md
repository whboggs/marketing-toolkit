# MTK Marketing

One Claude skill that stands in for the whole toolkit. It carries no workflows of its own. On each request it fetches [`../../INDEX.md`](../../INDEX.md) from this repo, picks the workflow that matches, fetches that file and follows it.

Install it once. After that, every change made in this repo reaches everyone who has it installed, from their next conversation.

## What it does

1. Fetches `claude/INDEX.md` from the `main` branch.
2. Matches the request to one entry, using the index's routing notes.
3. Fetches that entry's file and follows it as the instructions for the task.
4. Says in one line which workflow it loaded.

It stops and asks, without doing the task, when:

- the index or a workflow file cannot be fetched,
- nothing in the index fits the request,
- two workflows fit and the index does not say which wins, or
- the index points outside this repo.

## Requirements

- Claude with skills enabled.
- Web access, so Claude can fetch files from this repo.
- Whatever the chosen workflow needs. Each index entry lists this under **Needs** (for example, a Meta Ads connector for building ads).

## Install

Add the skill to Claude from `SKILL.md` in this folder. To package it for upload, zip this folder with `SKILL.md` inside it and rename the zip to `mtk-marketing.skill`.

If you also have a toolkit workflow installed as its own skill, remove it. Otherwise both can trigger on the same request.

## Use

Ask in plain language, for example:

- "Build these Meta ads in the [ad set name] ad set."
- "Give me ad concepts for [client]."
- "Set up MTK Attribution on [client]'s Gravity Forms site."
- "Evaluate [client]'s ads."

## Adding or changing a workflow

Everything is done in this repo:

- **Change a workflow:** edit its file. No reinstall.
- **Add a workflow:** add the file, then add an entry to [`../../INDEX.md`](../../INDEX.md). The steps are at the bottom of that file.
- **Move or rename a workflow file:** update its **File** path in the index in the same commit.

The one thing that needs a reinstall is a change to this folder's `SKILL.md`: the fetch steps, the stop rules, or the description Claude uses to decide when to trigger the skill. The description lists the kinds of task the toolkit covers, so a workflow in a brand-new area may need a line added there.

## Known limits

- **Trust:** anyone who installs this skill is letting this repo's `main` branch direct their Claude. The skill loads only from this repo and still asks before publishing, sending, deleting or spending.
- **Two fetches per task:** the index, then the workflow. If GitHub cannot be reached, the skill stops.
- **Fetch tools differ.** Some return a summary of a page, not its text. The skill is told to treat that as a failed fetch.

------
Developed by William Boggs | https://whboggs.com
© 2026 William Boggs
