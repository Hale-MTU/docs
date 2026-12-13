# Daily Readiness

> **Status:** Current implemented behavior.
> **Audience:** Users and contributors.
> **Implementation:** `features/readiness`, `features/bodyenergy`, `domain/insights`.
> **Navigation:** `Screen.DailyReadiness`, `Screen.BodyEnergyDetails`, `Screen.TrainingReadinessDetails`, `Screen.StressDetails`.
> **Related:** [Feature map](feature-map.md), [Body Energy](body-energy.md), [Sleep score and recovery](sleep-score-and-recovery.md).

Daily Readiness is a local wellness view that summarizes how ready the user may be for the day based on available Health Connect signals.

It is no longer a screen of its own. The readiness panel is a card inside the [Body Energy](body-energy.md) view: the two describe the same day from adjacent angles, and readiness linked to Body Energy for its detail anyway. The dashboard app bar icon that used to open it is gone; the view is reached through the dashboard's Body Energy tile or a Daily Readiness home screen widget.

## What It Includes

- Daily Readiness score.
- Training Readiness, with its own detail screen.
- HRV status.
- Intensity minutes.
- Physiological stress, with its own detail screen.
- Recommended activity, activity to avoid, alternatives, and adaptive goal context.
- The "Why" factor list explaining what moved the verdict.

## How It Works

OpenVitals combines available sleep, heart, activity, HRV, and stress-related signals using local rules. The card explains which signals were available and how missing data affected confidence.

When the Body Energy timeline is calibrated, the verdict also weighs the measured battery itself. The measured current score replaces the internal estimate, arriving at the day drained pulls an otherwise good morning out of "ready", and a low morning score still counts after a midday recharge. Without a calibrated timeline the internal estimate stands.

## Hydration

A day well behind the hydration goal (under 35 %) lowers the Daily Readiness score and Body Energy's readiness figure, and a day with little or nothing drunk raises the stress estimate. That only makes sense for someone who logs what they drink, so hydration is left out:

- without the Health Connect permission to read hydration;
- since 2.21.0, when nothing was logged on the day or in the 6 days before it: a day with nothing logged is not read as a dehydrated day. Someone who logs most days still sees hydration behind on a day they have not logged yet;
- when **Count hydration** in Settings, Recovery, on by default, is turned off, for someone who logs water only now and then and does not want a forgotten day to cost the score.

Left out, hydration neither lowers the score nor counts as an available signal. Up to 2.20.1 a day with no water logged counted as a day far behind the goal, every day, for anyone who did not log what they drank or never allowed the hydration read ([#440](https://github.com/Hale-MTU/OpenVitals/issues/440)).

## Navigation

Readiness follows the Body Energy view's selected day. Moving between days, opening the calendar, or refreshing reloads both together.

## Caveat

Daily Readiness is not medical advice. It is a local, rule-based estimate intended for general wellness context.
