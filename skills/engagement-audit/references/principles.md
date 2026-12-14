# The six principles

Each principle maps loosely onto the Hook model: **Trigger → Action → (Guidance) → Variable Reward → (Continuity) → Investment**.

## 1 — The Itch (internal trigger)

**Question:** Does the app address a recurring, meaningful user need?

Inspect:
- The emotional or practical trigger, value proposition, and return context.
- Onboarding, home screen, empty states, contextual entry points, opt-in reminders.
- Whether the product delivers on the need quickly rather than relying on notifications to manufacture urgency.

Flag: unclear purpose, generic onboarding, excessive prompts, anxiety- or guilt-based messaging.

Note: user psychology is a hypothesis until validated with research or data.

## 2 — The Lazy Thumb (low-friction action)

**Question:** How easily can a user accomplish the primary task?

Inspect:
- Taps/clicks, screens, mandatory fields, permission prompts, and decisions from launch → first value and return → core action. Label counts as **observed** (runtime) or **estimated** (source).
- Shortcuts, defaults, saved preferences, loading states, error recovery.
- Accessibility: labels, contrast, focus order, touch targets (≥ 44×44 pt / 48×48 dp), responsive layout.

Flag: redundant steps, premature login/signup walls, upfront permission requests without context.

Do **not** remove safety checks, consent, or necessary confirmations just to reduce taps.

## 3 — The Paved Path (guided next action)

**Question:** Does the user know what to do next without unnecessary cognitive effort?

Inspect:
- Information hierarchy, primary CTAs, onboarding progression, navigation, helpful defaults, empty states.
- Next steps after success, failure, or interruption; availability of back/skip/alternate routes.

Flag: competing CTAs, dead ends, confusing navigation, coercive or pre-selected defaults that don't serve the user.

## 4 — The Slot Machine (meaningful variable rewards)

**Question:** Is there useful, delightful variety without exploitative reward mechanics?

Inspect: discovery, personalized content, evolving environments, animations, achievements, feedback, fresh insights.

Distinguish meaningful variety (new relevant content, genuine insights, progress feedback) from cosmetic randomness or unpredictable incentives designed to prolong sessions.

Recommend rewards tied to real progress or discovery. Never recommend loot boxes, gacha, pay-to-win randomness, deceptive scarcity, or pressure — especially for children and vulnerable users.

Often **N/A** for clinical, safety-critical, and enterprise tools.

## 5 — The Bottomless Pit (continuity)

**Question:** Can users smoothly continue when they have another legitimate goal — and stop when finished?

Inspect: post-action screens, related content, recommendations, task queues, pagination, progress indicators, resume behavior.

Check for **both** relevant next steps **and** clear completion/exit points. Stopping and resuming should be easy.

Flag: dead ends, as well as unwanted autoplay, infinite feeds without stopping cues, forced continuation, session-length optimization disconnected from user value.

## 6 — The Piggy Bank (accumulated value / investment)

**Question:** Does continued use build something useful and personally meaningful?

Inspect: saved data, history, collections, preferences, progress, personalization, achievements, cross-session persistence.

Trace storage and retrieval; test reload/relaunch persistence where practical. Inspect export, reset, deletion, and privacy controls.

Reward genuine compounding value. Flag sunk-cost pressure, punitive streak loss, artificial lock-in (no export), and unnecessary data collection.
