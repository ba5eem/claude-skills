# Scoring

Score each applicable principle **0–5** based on evidence of implementation.

| Score | Meaning |
|---|---|
| 0 | Confirmed absent or actively counterproductive (e.g. a dark pattern dominates this principle) |
| 1 | Minimal, fragmented implementation |
| 2 | Partially implemented with major gaps |
| 3 | Functional baseline with identifiable friction |
| 4 | Strong, coherent implementation with minor gaps |
| 5 | Excellent implementation, **verified** against relevant flows via tests or runtime evidence (source-only evidence caps at 4) |
| N/A | Not appropriate for this product — explain why |
| Unknown | Insufficient evidence — explain what is missing. Never treat as 0; never award points for plans |

For every score report:
- **Confidence:** high / medium / low
- **Evidence type:** runtime, test, source, or unverified

## Overall score

```
overall = round(100 × sum(numeric scores) / (5 × count(numeric scores)))
```

- If no principle is numerically scored, report **unavailable**.
- **Coverage** = numerically scored principles / applicable principles (applicable = numeric + Unknown; N/A excluded). Report as e.g. `4/5`.
- Label the result **provisional** if any principle is Unknown, coverage < 100%, or most evidence is source-only.
- Always state: this is a heuristic UX implementation score, not a retention prediction.

### Example

Scores: Itch 3, Lazy Thumb 4, Paved Path 2, Slot Machine N/A, Bottomless Pit Unknown, Piggy Bank 3.
- Numeric: 3 + 4 + 2 + 3 = 12 over 4 principles → 100 × 12 / 20 = **60**
- Coverage: 4 / 5 (Slot Machine excluded as N/A; Bottomless Pit Unknown)
- Label: **provisional**
