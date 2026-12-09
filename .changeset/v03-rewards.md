---
"@bloopy/ui": minor
---

Add Progress ring, Hearts, and Steps.

- **Progress ring**: a chunky ring for a daily goal, with an icon or a count in the middle. The fill springs around the ring. When the ring fills on screen, the middle bumps, the success cue plays, and screen readers hear "Goal complete". It has the `progressbar` role.
- **Hearts**: lives as plump candy hearts, in a row or as one heart and a count for a top bar. A lost heart pops off, the row shakes, and the error cue plays. A life that comes back pops in. It has the `meter` role, with a value such as "3 of 5 lives". `Heart` is the icon alone.
- **Steps**: progress through a short flow, such as onboarding, as segments that fill or dots that grow. It is a list, and the current step has `aria-current="step"`. It runs and fills from the right in right-to-left text.
- **Tokens**: a new `heart` reward role (cherry) with `-foreground`, `-edge`, `-soft`, and `-ink` steps, and a `pop-out` animation for a lost heart.
