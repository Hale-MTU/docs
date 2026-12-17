# Reminders

> **Status:** Current implemented behavior.
> **Audience:** Users and contributors.
> **Implementation:** `features/hydration/reminders`, `features/mindfulness/reminders`, `features/cycle/reminders`, `features/medications/reminders`, `core/reminders`, `features/settings`.
> **Navigation:** hydration detail, mindfulness detail, Settings > Cycle, the medications screen, reminder-related settings.
> **Related:** [Feature map](feature-map.md), [Hydration](hydration.md), [Mindfulness](mindfulness.md), [Cycle tracking](cycle-tracking.md), [Medications](medications.md).

OpenVitals reminders are local device notifications for supported wellness workflows.

## Hydration Reminders

Hydration reminders can use an active time window and interval schedule. They pause after the daily hydration goal is reached and resume on the next day. Saving a hydration entry can automatically hide an active hydration reminder.

## Mindfulness Reminders

Mindfulness reminders can help users return to timer or session logging workflows. Reminder settings stay local to the device.

## Cycle Reminders

Settings > Cycle holds three local cycle reminders, off by default: a daily check-in at a chosen time that is skipped once the day is logged, a heads-up one to three days before the estimated range of the next period, and a quiet prompt when a cycle runs past that range. What the notification says is a choice: neutral text by default, descriptive text, or a custom title and message. The lock screen always shows neutral text.

## Pill Reminder

When the contraceptive pill is tracked, a daily reminder fires on taking days at the chosen time and skips pause days. It stays quiet once today's pill is marked as taken, from the cycle screen or from the notification's own Taken action. It has its own switch and follows the cycle reminders' visibility setting.

## Visit Reminders

Since 2.20.0 a planned visit typed in [medical records](medical-records.md#planning-a-follow-up) can carry a reminder to book it, one or two weeks or a month before the visit, or a number of days you choose. It comes in the morning of its day, in the **Visit reminders** notification channel, names no doctor and no visit, and opens the planned visit. It travels with phone sync and in a [backup](backup.md), and both phones remind. Since 2.20.1 a [repeating visit](medical-records.md#repeating-visits) carries its reminder on to the next one.

## Medication Reminders

Since 2.19.0, [medication](medications.md) reminders are off until turned on from the medications screen, which asks for the notification permission first. A dose that came due before they were turned on is not announced.

- **One notification per time of day.** The medications due at 08:00 share one notification. With one medication it reads its name and amount; with several it lists them. Since 2.22.0, where you count the [supply](medications.md#supply) of a medication, it also says how many units are left, and when it is time to buy more.
- **Three buttons:** Taken, Skip, and In 10 minutes. With several medications the first two read All taken and Skip all. A button acts on the day, the time and the medications its notification showed, so a tap after midnight logs last night's dose, and never a medication added since.
- **A button does not overwrite the app.** Taken and Skip write only where nothing was said of the dose yet.
- **A follow-up, once,** half an hour after the first, when the dose is still not logged. It can be turned off.
- **A snooze** takes the notification away and brings it back ten minutes later, with a sound.
- **Only the latest dose of a medication has a notification.** When the evening dose comes due, a morning one still unanswered goes; it shows in the app as not logged.
- **A late alarm still announces the dose,** worded "Scheduled for 08:00", up to four hours late, and never past half the way to that medication's next dose. Later than that, the dose is only recorded as never announced. Since 2.22.0 a follow-up or the end of a snooze keeps to the same limit, so a phone switched on the next morning does not sound for yesterday's dose.
- **The pop-up stays.** Up to 2.21.0 a second alarm for the same dose could replace the reminder without a sound a moment later, and Android then showed only its icon ([#430](https://github.com/Hale-MTU/OpenVitals/issues/430)). Since 2.22.0 a reminder already on screen is left alone unless what it says changes.
- **The lock screen** shows that a medication reminder is there and when it was for. It never shows a medication's name.
- **After a restart or an app update** the notifications still worth showing are put back, quietly. Coming back to the app does not bring back one that was swiped away.

No exact-alarm permission is used. The moment to wake at is given to Android twice: once as an alarm allowed while the phone idles, and once as an alarm to be delivered within a ten-minute window. Android may still deliver either late, most of all while saving battery. When any reminder of the last seven days arrived more than fifteen minutes late or not at all, the medications screen says how many.

## Android Permissions

On Android versions that require it, OpenVitals asks for notification permission before showing reminders. Boot completion permission is used to restore local schedules after a reboot, an app update, or a clock or time-zone change. Hydration, mindfulness, cycle and medication reminders are restored the same way. A medication dose is known by its day and time on the clock, so after a change of time zone a dose already announced is not announced as new.

## Privacy

Reminder preferences are stored locally. Reminders do not upload health data and do not require an OpenVitals account. Medication reminders never name a medication on the lock screen.
