# claude-skills

Skills for [Claude Code](https://docs.claude.com/en/docs/claude-code/skills), installable with one command.

## Install

```bash
# Install all skills globally (~/.claude/skills)
npx --allow-git=all github:ba5eem/claude-skills

# Install one skill into the current project (./.claude/skills)
npx --allow-git=all github:ba5eem/claude-skills install engagement-audit --project

# List available skills
npx --allow-git=all github:ba5eem/claude-skills list
```

> `--allow-git=all` is required on npm 12+, which blocks git-hosted packages by default. Older npm versions ignore it.

Options: `--project` / `-p`, `--global` / `-g` (default), `--dir <path>`, `--force` / `-f`.
Uninstall with `npx --allow-git=all github:ba5eem/claude-skills uninstall engagement-audit`.

Restart Claude Code after installing so it picks up the new skills.

## Skills

### engagement-audit

Audits an app or website codebase against six habit-forming UX principles (adapted from the Hook model): **The Itch, The Lazy Thumb, The Paved Path, The Slot Machine, The Bottomless Pit, The Piggy Bank**. Produces evidence-backed scores, a dark-pattern check, and a prioritized engineering backlog — read-only, optimized for user value rather than compulsive use.

Try it: *"Run an engagement audit on this repo"* or *"Quick engagement audit of the onboarding flow."*

## Layout

```
skills/<name>/SKILL.md        # skill entry point (YAML frontmatter + instructions)
skills/<name>/references/     # detail loaded on demand
bin/cli.js                    # zero-dependency installer
```
