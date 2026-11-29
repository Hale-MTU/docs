# Sleep Score And Recovery

> **Status:** Current implemented behavior; caffeine sleep integration remains a proposal.
> **Audience:** Users and contributors.
> **Implementation:** `features/recovery`, `features/sleep`, `domain/insights/SleepScore.kt`.
> **Navigation:** opened from the sleep detail experience; widget `SLEEP`.
> **Related:** [Feature map](feature-map.md), [Sleep tracking](sleep-tracking.md), [Beverage logging and caffeine](beverage-logging-and-caffeine.md).

Sleep score and recovery views explain sleep quality using local, non-diagnostic calculations.

## Sleep Score

The sleep score summarizes recent sleep using available Health Connect sleep data. The score can include context such as:

- Duration.
- Efficiency.
- Continuity.
- Regularity.
- Confidence and missing-data notes.

The overnight HRV the score reads is one value per night. Since 2.18.0 a night split by a short waking counts as one, sleep under three hours is a nap and no night, and several readings count only when they span half the night, the same nights [Body Energy](body-energy.md#activity-drain-and-the-nights-hrv) reads.

Tapping the sleep score or sleep efficiency card opens the details for the day the sleep screen shows.

The score is an OpenVitals wellness estimate, not a Health Connect record and not medical advice.

## Sleep Efficiency

Sleep efficiency focuses on time asleep compared with the broader sleep window. It helps explain whether a long sleep session was mostly restful or interrupted.

## Stage Timeline

Sleep detail views can show a time-based stage graph when stage data is available. Supported stage labels include asleep or sleeping, light, deep, REM, awake, awake in bed, and out of bed.

## Caffeine Context

Direct caffeine-aware sleep context is planned, not currently part of the sleep score implementation. Today, caffeine timing and active-caffeine guidance live in the standalone caffeine feature. Missing caffeine data is neutral and does not reduce sleep scores.

## Detail Screens

Recovery detail screens show formula context, component values, confidence, and references so users can see why a score or efficiency value changed.
