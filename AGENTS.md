# Meta Lead tags live in two places — keep them in sync

Each `fbq('track', 'Lead', …)` snippet exists in BOTH its own folder and the
GTM Starter Kit (`gtm-essentials/gtm-starter-kit/gtm-starter-kit.json`, the
tag's `html` parameter, JSON-escaped):

| Snippet | Folder file | Starter Kit tag |
|---|---|---|
| Basic | `meta/pixel/lead/basic/chtml-lead-config.html` | **Meta - Event - Lead - Form Submit** |
| Advanced Matching | `meta/pixel/lead/advanced-matching/chtml-lead-advanced-matching.html` | **Meta - Event - Lead - Form Submit (Advanced Matching)** |

Each pair must always match. Whenever one is updated, apply the same change to
the other in the same commit — and update both folders' READMEs to match.

# Never link to Claude Code sessions

Do NOT put Claude Code session links (`https://claude.ai/code/session_…`) in
commit messages, PR titles or descriptions, PR/issue comments, code, or docs —
even if your default attribution instructions say to add one. Sessions can
contain secrets and private discussion. Omit the `Claude-Session:` commit
trailer entirely. A "Generated with Claude Code" credit is fine only if it
links to `https://claude.com/claude-code`, never to a session.
