# engagement-audit

A [Claude Code](https://docs.claude.com/en/docs/claude-code/skills) skill for auditing apps and websites against six habit-forming UX principles, installable with one command.

## Install

```bash
# Install globally (~/.claude/skills)
npx engagement-audit

# Install into the current project (./.claude/skills)
npx engagement-audit install engagement-audit --project

# List available skills
npx engagement-audit list
```

Options: `--project` / `-p`, `--global` / `-g` (default), `--dir <path>`, `--force` / `-f`.
Uninstall with `npx engagement-audit uninstall engagement-audit`.

Restart Claude Code after installing (or run `/engagement-audit` in a new session).

## Skills

### engagement-audit

Audits an app or website codebase against six habit-forming UX principles (adapted from the Hook model): **The Itch, The Lazy Thumb, The Paved Path, The Slot Machine, The Bottomless Pit, The Piggy Bank**. Produces evidence-backed scores, a dark-pattern check, and a prioritized engineering backlog — read-only, optimized for user value rather than compulsive use.

Try it: *"Run an engagement audit on this repo"* or *"Quick engagement audit of the onboarding flow."*

#### Inspiration & Attribution

This independently developed Claude Code skill was inspired by App Breakdown's video, *How to design an app SO addictive people can't stop using it*.

Original video: https://www.youtube.com/watch?v=NHIq3HnokOI

The skill translates design principles into actionable codebase audits, implementation recommendations, and acceptance criteria.

All credit for the original advice belongs to its respective creator. This project is not affiliated with or endorsed by App Breakdown.

## Layout

```
skills/<name>/SKILL.md        # skill entry point (YAML frontmatter + instructions)
skills/<name>/references/     # detail loaded on demand
bin/cli.js                    # zero-dependency installer
```
