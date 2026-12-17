# Reminders

> **Status:** Current implemented behavior.
> **Audience:** Users and contributors.
> **Implementation:** `features/hydration/reminders`, `features/mindfulness/reminders`, `features/cycle/reminders`, `features/medications/reminders`, `core/reminders`, `features/settings`.
> **Navigation:** Settings > Reminders; a Reminders row on the hydration, mindfulness and medications screens, on a medication's page and in Settings > Cycle opens it.
> **Related:** [Feature map](feature-map.md), [Hydration](hydration.md), [Mindfulness](mindfulness.md), [Cycle tracking](cycle-tracking.md), [Medications](medications.md).

OpenVitals reminders are local device notifications for supported wellness workflows.

## One Screen For Every Reminder

Since 2.22.2 every reminder is set on one screen, Settings > Reminders:

- **At the top**, what all reminders share: a way to allow notifications when they are not allowed, that Android may deliver a reminder some minutes late, that Do Not Disturb silences reminders unless you let them through, and a link to the app's notification settings.
- **Medications**, once you track one: the switch, the follow-up, a switch for each medication with doses due (listed when there is more than one, or one is off), how many reminders of the last seven days came late or not at all, and the settings of the medication reminders' notification channel.
- **Hydration**: the switch, the interval and the active window.
- **Mindfulness**: the switch and the time.
- **Cycle**: the three cycle reminders and what they may say, and the pill reminder while a pill scheme is kept.
- **Visits**: the planned visits with a reminder still to come, by the day it comes. A visit's reminder is set on the visit itself; a tap opens the visit.

Up to 2.22.1 reminders were set in four places: medications, hydration and mindfulness on their own screens, the cycle in Settings > Cycle, and visits on each visit. The hydration, mindfulness and medications screens and Settings > Cycle now keep one **Reminders** row that says whether their reminders are on, or what keeps them from showing, such as notifications that are not allowed or medication reminders that came late, and opens this screen at their section.

Turning a reminder on asks for the notification permission first, and turns it on once the permission is granted. Once Android stops asking, because the permission was refused for good, the app's notification settings open instead of a button that does nothing.

## Hydration Reminders

Hydration reminders can use an active time window and interval schedule. They pause after the daily hydration goal is reached and resume on the next day. Saving a hydration entry can automatically hide an active hydration reminder.

## Mindfulness Reminders

Mindfulness reminders can help users return to timer or session logging workflows. Reminder settings stay local to the device.

## Cycle Reminders

Three local cycle reminders, off by default, sit in Settings > Reminders since 2.22.2 (before, in Settings > Cycle): a daily check-in at a chosen time that is skipped once the day is logged, a heads-up one to three days before the estimated range of the next period, and a quiet prompt when a cycle runs past that range. What the notification says is a choice: neutral text by default, descriptive text, or a custom title and message. The lock screen always shows neutral text.

## Pill Reminder

When the contraceptive pill is tracked, a daily reminder fires on taking days at the chosen time and skips pause days. The pill scheme is kept in Settings > Cycle; since 2.22.2 its reminder is set in Settings > Reminders. It stays quiet once today's pill is marked as taken, from the cycle screen or from the notification's own Taken action. It has its own switch and follows the cycle reminders' visibility setting.

## Visit Reminders

Since 2.20.0 a planned visit typed in [medical records](medical-records.md#planning-a-follow-up) can carry a reminder to book it, one or two weeks or a month before the visit, or a number of days you choose. It comes in the morning of its day, in the **Visit reminders** notification channel, names no doctor and no visit, and opens the planned visit. Since 2.22.2 Settings > Reminders lists the planned visits whose reminder is still to come; the reminder itself is still set on the visit. It travels with phone sync and in a [backup](backup.md), and both phones remind. Since 2.20.1 a [repeating visit](medical-records.md#repeating-visits) carries its reminder on to the next one.

## Medication Reminders

Since 2.19.0, [medication](medications.md) reminders are off until you turn them on, and turning them on asks for the notification permission first. Since 2.22.2 they are turned on in Settings > Reminders; before, on the medications screen. A dose that came due before they were turned on is not announced.

- **One notification per time of day.** The medications due at 08:00 share one notification. With one medication it reads its name and amount; with several it lists them. Since 2.22.0, where you count the [supply](medications.md#supply) of a medication, it also says how many units are left, and when it is time to buy more.
- **Three buttons:** Taken, Skip, and In 10 minutes. With several medications the first two read All taken and Skip all. A button acts on the day, the time and the medications its notification showed, so a tap after midnight logs last night's dose, and never a medication added since.
- **One medication can be left out,** since 2.22.2. Its own switch, **Remind me of each dose** in its editor or in Settings > Reminders, leaves it out while the others are still reminded of. A medication left out is neither announced nor counted as late. The switch belongs to this phone, like every reminder switch, and a [backup](backup.md) carries it. Turned back on, its reminders start from then, so a dose that came due while it was off is not counted as late.
- **A button does not overwrite the app.** Taken and Skip write only where nothing was said of the dose yet.
- **A follow-up, once,** half an hour after the first, when the dose is still not logged. It can be turned off.
- **A snooze** takes the notification away and brings it back ten minutes later, with a sound.
- **Only the latest dose of a medication has a notification.** When the evening dose comes due, a morning one still unanswered goes; it shows in the app as not logged.
- **A late alarm still announces the dose,** worded "Scheduled for 08:00", up to four hours late, and never past half the way to that medication's next dose. Later than that, the dose is only recorded as never announced. Since 2.22.0 a follow-up or the end of a snooze keeps to the same limit, so a phone switched on the next morning does not sound for yesterday's dose.
- **The pop-up stays.** Up to 2.21.0 a second alarm for the same dose could replace the reminder without a sound a moment later, and Android then showed only its icon ([#430](https://github.com/Hale-MTU/OpenVitals/issues/430)). Since 2.22.0 a reminder already on screen is left alone unless what it says changes.
- **The lock screen** shows that a medication reminder is there and when it was for. It never shows a medication's name.
- **After a restart or an app update** the notifications still worth showing are put back, quietly. Coming back to the app does not bring back one that was swiped away.

No exact-alarm permission is used. The moment to wake at is given to Android twice: once as an alarm allowed while the phone idles, and once as an alarm to be delivered within a ten-minute window. Android may still deliver either late, most of all while saving battery. When any reminder of the last seven days arrived more than fifteen minutes late or not at all, Settings > Reminders and the medications screen say how many.

## Android Permissions

On Android versions that require it, OpenVitals asks for notification permission before showing reminders. Boot completion permission is used to restore local schedules after a reboot, an app update, or a clock or time-zone change. Hydration, mindfulness, cycle and medication reminders are restored the same way. A medication dose is known by its day and time on the clock, so after a change of time zone a dose already announced is not announced as new.

## Privacy

Reminder preferences are stored locally. Reminders do not upload health data and do not require an OpenVitals account. Medication reminders never name a medication on the lock screen.
