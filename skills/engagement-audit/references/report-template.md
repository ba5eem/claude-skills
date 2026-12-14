# Report template

Short mode: include only **Executive summary**, **Scorecard**, and the **top 5** backlog items.

---

## Engagement audit — [product]

### Executive summary
Product and type, primary user journey, overall score /100 (provisional?), evidence coverage, confidence, and the three biggest opportunities. If the request was to make the product "addictive," note the reframing in one sentence.

### Scorecard

| Principle | Score /5 | Confidence | Evidence | Main gap |
|---|---|---|---|---|
| 1 — The Itch | | | | |
| 2 — The Lazy Thumb | | | | |
| 3 — The Paved Path | | | | |
| 4 — The Slot Machine | | | | |
| 5 — The Bottomless Pit | | | | |
| 6 — The Piggy Bank | | | | |

Include reasons for any N/A or Unknown. Then: **Overall:** NN/100 · **Coverage:** x/y · provisional/final.

### Journey friction
Map first-use and returning-use journeys step by step. Give interaction counts labeled **observed** or **estimated**. Identify high-friction steps and safety-critical steps that must remain.

### Dark patterns
List confirmed and suspected instances from the checklist, with evidence. Write "None found in inspected scope" and the scope if none.

### Detailed findings
For each principle: what works, what is missing or harmful, code evidence, recommended changes, how to validate.

### Prioritized engineering backlog

Priorities: **P0** critical safety/autonomy issue or core-task blocker · **P1** major UX barrier · **P2** improvement · **P3** polish.

Group as **Quick wins**, **Medium-term**, **Larger investments**; order by user impact vs. effort. Deduplicate issues that span principles.

Each item:
- **Title** — principle(s), priority, complexity (S/M/L)
- **User impact**
- **Evidence:** `path:line` and symbol/route
- **Proposed implementation:** target files/modules (mark new files *proposed*), dependencies
- **Acceptance criteria:** testable statements
- **Validation:** metric or usability test. Never fabricate baselines or expected percentage lifts.

### Validation and limitations
Inspected scope, skipped areas, tests/preview actually run, blockers, missing analytics, assumptions. Suggest privacy-preserving metrics suited to the product (time to first value, primary-task completion, abandonment, voluntary return rate, time to safe task completion) and guardrails (opt-outs, error rates, satisfaction, accessibility). Do not suggest collecting sensitive data without legitimate need and consent.

---

## Worked example (format only — values are illustrative)

**Scorecard row**

| Principle | Score /5 | Confidence | Evidence | Main gap |
|---|---|---|---|---|
| 2 — The Lazy Thumb | 3 | Medium | Source | Account creation required before first log entry (`src/navigation/RootStack.tsx:42`, `AuthGate`) |

**Backlog item**

- **Defer signup until after first value** — Lazy Thumb, Paved Path · P1 · M
- **User impact:** New users must complete a 4-field signup (estimated 6 taps) before logging anything, delaying first value.
- **Evidence:** `src/navigation/RootStack.tsx:38-55` (`AuthGate` wraps all routes); `src/screens/SignupScreen.tsx:12-80`.
- **Proposed implementation:** Allow guest mode with local persistence via existing `src/store/entries.ts`; prompt account creation after first saved entry. New file *(proposed)*: `src/screens/GuestUpgradePrompt.tsx`. No new dependencies.
- **Acceptance criteria:** A fresh install can create and view an entry without an account; guest entries migrate to the account on signup; prompt is dismissible and not re-shown more than once per 7 days.
- **Validation:** Time to first saved entry and first-session completion rate (compare before/after); usability test with 5 new users.
