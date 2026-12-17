# Log Sleep By Hand

You can log a night or a nap yourself, for when you would rather not wear a watch in bed or no device recorded it. OpenVitals saves it to Health Connect, and it counts on the dashboard, the Sleep screen and in the sleep score like any other sleep. See [Sleep tracking](../features/sleep-tracking.md).

Available since OpenVitals 2.22.0 ([#463](https://github.com/Hale-MTU/OpenVitals/issues/463)).

## Steps

1. Tap **Log** on the dashboard, then the **Sleep** tile.
2. Pick the **Day you woke up**. The form opens on last night.
3. Set when you **Fell asleep** and when you **Woke up**. A time you fell asleep that is later on the clock than the time you woke up is taken as the evening before, so 23:00 to 07:00 is a night and 14:00 to 14:40 a nap.
4. Check the length, and the two dates and times under it, then tap **Save**.

The first time, the form asks for Health Connect write access to sleep. The **Grant** button asks for that alone.

**No Sleep tile?** If you arranged the Log grid yourself, a new tile does not join it on its own. Tap the pencil at the top of the grid and add Sleep from the list below it.

## Edit Or Delete An Entry

Open the Sleep screen, go to the day, and tap the session. Its **Entries** card has a pencil to edit the times and a bin to delete the entry from Health Connect, after a confirmation. If you change when the sleep began, [your note](../features/sleep-tracking.md#notes) on it moves along.

The card also covers other sleep OpenVitals wrote without stages, such as a [CSV import](../features/csv-import.md#sleep) with no time asleep or time to fall asleep. Sleep with stages, and sleep another app wrote, is read-only.

## What To Expect

- **No stages.** You type when you slept, not how, so the entry has no light, deep or REM sleep, and all of it counts as asleep.
- **The sleep score is a rougher one.** With no time awake to count, it mostly follows how long you slept, and it can show low confidence.
- **Two entries less than an hour apart show as one night.** The Entries card still lists each of them. The time between them counts as sleep on the dashboard and the Sleep screen.
- **A watch's record of the same night can take its place.** When another app recorded the night too, only one of the two is shown: see [One night from two apps](../features/sleep-tracking.md#one-night-from-two-apps).

## If It Does Not Save

- "The time you woke up is still ahead": the day or the time you woke up is in the future. Check the day first.
- "Both times are the same": set two different times.
