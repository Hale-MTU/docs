# Sleep Tracking

> **Status:** Current implemented behavior.
> **Audience:** Users and contributors.
> **Implementation:** `features/sleep`, `features/manualentry/sleep`, `data/repository/SleepRepository.kt`.
> **Navigation:** `Screen.Sleep`, `Screen.SleepDetail`, `Screen.SleepEntry`, `Screen.SleepEntryEdit`, widget `SLEEP`, `ManualEntryWidgetId.SLEEP`.
> **Related:** [Feature map](feature-map.md), [Log sleep by hand](../how-to/log-sleep.md), [Sleep score and recovery](sleep-score-and-recovery.md), [Statistics](statistics.md).

The sleep feature owns the main period-based sleep detail screen and individual sleep-session detail route.

## What It Shows

Sleep can show:

- Sleep sessions for the selected period.
- Day summaries and period summaries.
- Sleep stage timelines where Health Connect stage data is available.
- Duration, efficiency, score, continuity, goal progress, and recovery context.
- Session lists and session details.
- Your own note on a night or a session, since 2.21.0.
- Previous-period comparisons, baselines, confidence, and source labels.

## Detail Pattern

Sleep follows the canonical period-detail model:

- Day, week, month, and year ranges.
- Selected anchor date.
- Previous/next navigation and calendar selection.
- Pull to refresh.
- Day-specific content when a daily summary is available.
- Week/month/year content when sessions exist in the selected period.
- Reorderable sections.

The sleep session detail route is separate from the period overview and focuses on one session's timing, stages, and source context.

## One Night From Two Apps

Two apps often record the same night, such as a phone sleep app and a watch's app. Sessions from different apps are the same night when their overlap covers 85 % of the shorter one, and only one of them is shown.

- Since 2.21.0, a session spanning under three quarters of the other's time in bed is taken as part of the night, such as an estimate a watch app wrote before the night was over, and gives way however many stages it holds. A whole night of 9 hours 38 minutes from Sleep as Android now wins over an overnight estimate of 2 hours 45 minutes; up to 2.20.1 the estimate won, for its stages.
- Between two sessions that each cover the night, the more detailed one is shown: the one with more stages first, then the longer one.

Health Connect's own Data sources and priority order cannot be read by apps, so it plays no part in this choice ([#436](https://github.com/Hale-MTU/OpenVitals/issues/436)).

## Sleep Logged By Hand

Since 2.22.0 the Log grid's Sleep tile saves a night or a nap no device recorded, from the day you woke up and two times. The entry is a Health Connect sleep session without stages. It can be edited and deleted from the **Entries** card on the session's own screen. See [Log sleep by hand](../how-to/log-sleep.md).

## Notes

Since 2.21.0 a night on the Day view and a session on its own screen have a **Your note** card: a sleep diary, for what might have shaped the night, such as late caffeine, stress, a big meal or a warm room.

- **Add a note** or **Edit note** opens a form with the note as one text of up to 1,000 characters. Save keeps it; Delete, or saving an empty text, removes it.
- The lists of sessions show a note's first lines under its session, so a bad night says why when you go back through a week or a month.
- A note is kept in OpenVitals, not in Health Connect: Health Connect lets an app change only the records it wrote, and most sleep comes from a watch's app. Other apps don't see it. It is never offered through [Share with other apps](data-sharing.md), and never reaches a widget, a notification or the health report.
- A note is filed under the start of the session it was written on, and shows on whichever session or night covers that moment. It stays on its night when the segments of a night are joined, when one app's session is shown over another's, and on another phone. When two notes fall in one session, as when two segments that each had a note are joined, they show as one text, and the next save keeps that text as one note.
- [Sync with another phone](device-sync.md#drinks-foods-and-what-is-kept-beside-a-workout) and a [backup](backup.md) carry the notes with the Sleep category, for the sessions in the chosen range; the newer edit wins.
- The session details card still shows the notes the recording app wrote itself, read-only.

## Related Features

- [`sleep-score-and-recovery.md`](sleep-score-and-recovery.md): sleep score, sleep efficiency, recovery details, and confidence.
- [`beverage-logging-and-caffeine.md`](beverage-logging-and-caffeine.md): standalone caffeine tracking, active-caffeine context, and bedtime guidance.
