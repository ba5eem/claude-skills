# Dark-pattern checklist

Check every traced flow against this list. A **confirmed** instance becomes a backlog item at the default priority below (raise it for children, clinical, or financial contexts). A **suspected** instance (source-only, ambiguous) is reported with low confidence and a validation step.

Never recommend introducing any of these, even if asked to "increase engagement."

| Pattern | What it looks like in code/UI | Default priority |
|---|---|---|
| Roach motel | Signup is one tap; cancel/delete account/unsubscribe is buried, multi-step, or requires contacting support | P0 |
| Forced continuity | Free trial silently converts to paid; no reminder before charge | P0 |
| Pre-checked consent | Marketing, tracking, or data-sharing checkboxes/toggles default to on | P0 |
| Hidden costs / drip pricing | Fees or totals revealed only at the last step | P0 |
| Manipulative mechanics for minors | Loot boxes, gacha, streak pressure, social comparison, or purchase prompts in child-directed experiences | P0 |
| Confirmshaming | Decline options worded to guilt ("No thanks, I don't like saving money") | P1 |
| Fake urgency / scarcity | Countdown timers that reset, "Only 2 left!" not backed by real inventory | P1 |
| Nagging | Repeated permission/notification/rating prompts after dismissal; no "don't ask again" | P1 |
| Punitive streaks | Loss of earned progress/value for missing a day; streak-loss notifications designed to induce anxiety | P1 |
| Notification spam | High default frequency, no granular controls, re-enabling after opt-out | P1 |
| Disguised ads / bait-and-switch | Ads styled as content or buttons; CTAs that do something other than labeled | P1 |
| Infinite feed without stopping cues | Endless scroll/autoplay with no "you're caught up," no autoplay toggle | P2 |
| Artificial lock-in | User-created data cannot be exported in a usable format | P2 |
| Obstruction of privacy settings | Privacy controls fragmented or hard to find | P2 |

When searching source, look for: default values of consent/notification state, cancellation/deletion routes and their step counts, timer/countdown components, prompt-frequency logic, streak reset logic, autoplay defaults, and export endpoints.
