# Settings And Preferences

> **Status:** Current implemented behavior.
> **Audience:** Users and contributors.
> **Implementation:** `features/settings`, `data/repository/PreferencesRepository.kt`.
> **Navigation:** `Screen.Settings` and settings subsection routes; sections in `SettingsSection`.
> **Related:** [Feature map](feature-map.md), [Permissions](../app/permissions.md), [Metric detail customization](metric-detail-customization.md).

Settings centralize app preferences, Health Connect access, imports, goals, reminders, and diagnostics.

## Display

Users can configure:

- Language: English or one of the eighteen shipped translations (Korean and Brazilian Portuguese since 2.24.0, the latter still mostly the European Portuguese texts; Dutch since 2.21.0; Greek since 2.18.0, still being completed), or the system's.
- Unit system.
- First day of the week, since 2.24.0: Monday (the default), Saturday or Sunday. It cuts the weeks in charts, the weekly cardio load, intensity minutes and a report's weekly rows, and orders the columns of the month and year heatmaps and the cycle calendar. With rolling dates only the heatmaps and the cycle calendar follow it.
- Theme mode, including system, light, dark, and AMOLED.
- Home widget refresh interval: 15, 30, 60 or 120 minutes.

Display preferences affect app presentation only. They do not rewrite Health Connect records.

## Metric Preferences

Metric-specific settings include:

- Activity week mode, such as Monday-to-Sunday or rolling last 7 days.
- Favorite or latest activity defaults used by activity entry and recording setup.
- Distance from GPS routes, off by default: a workout with a route takes the route's length as its distance. See [Activity metrics](activity-metrics.md#workout-distance).
- Calorie data mode, including optional OpenVitals total-calorie calculation when Health Connect totals are missing.
- Sleep range mode, including rolling 24 hours, noon boundary, and evening boundary.
- Caffeine sensitivity, daily limit, and bedtime guidance.
- Blood pressure guideline: ACC/AHA 2017, ESH 2023, ESC 2024 or ISH 2020, see [Heart and vitals](heart-and-vitals.md).
- Morning and evening, in Vitals since 2.21.0: the hours that count as morning (04:00 to 12:00 unless changed) and as evening (19:00 to 02:00) on the blood pressure screen and in the health report. Evening can run past midnight; where the two overlap, a reading counts as morning. See [Blood pressure by time of day](heart-and-vitals.md#blood-pressure-by-time-of-day).
- Body profile: birth year, weight, height, resting and maximum heart rate, and sex. The workout calorie estimates, the basal metabolic rate, cardio load, the heart rate zones and the maximum heart rate read it; without a sex, the calorie estimate and cardio load take the mean of the men's and women's formulas. With [OpenWatch](../../openwatch/index.md) installed and connected, the profile is kept the same in both apps.
- Basal metabolic rate estimate, off by default: one Mifflin-St Jeor value per day written to Health Connect, see [Body metrics](body-metrics.md).
- Body Energy calibration.
- Count hydration, in Recovery since 2.21.0: whether what you drink counts in Daily readiness, Body Energy and stress tracking. On by default; with nothing logged for 7 days hydration stops counting on its own. See [Daily readiness](daily-readiness.md#hydration).
- A Start over card that wipes and rebuilds the Body Energy, Recovery and Expenditure history OpenVitals worked out itself, see [Body Energy](body-energy.md).

## Activity Recording

Settings, Activities, Activity recording holds the recording's own choices, **Auto-idle** among them: whether standing still counts as moving time and, since 2.24.0, whether it pauses the recording. See [Auto-idle](activity-recording.md#auto-idle). Since 2.24.0, **Export new recordings** saves each new recording as a file; see [Export each new recording](activity-recording.md#export-each-new-recording).

## Goals And Reminders

Settings expose local goals for supported metric families. Since 2.22.2 every reminder is set on one screen, Settings, Reminders: medications, hydration, mindfulness, the cycle and the pill, and a list of the planned visits whose reminder is still to come. See [Reminders](reminders.md#one-screen-for-every-reminder).

Medications has no row in Settings any more: the [medications](medications.md) screen opens from its dashboard tile, the Log grid, a reminder and medical records.

Goals and reminders are local app preferences. They help shape guidance and notifications but do not create Health Connect health records by themselves.

## Cycle

Settings > Cycle holds the tracking contexts (PMS, PMDD, endometriosis, PCOS, perimenopause, thyroid), the age band taken from the body profile's birth year, the contraceptive pill scheme, a Reminders row that opens the cycle reminders and the pill reminder in Settings > Reminders (since 2.22.2), a JSON backup of the day-log journal, and a Delete cycle journal action. All of it is local; nothing here is written to Health Connect. See [Cycle tracking](cycle-tracking.md).

## Sync And Backup

**Sync with another phone** opens the phone-to-phone sync wizard, which copies Health Connect records and what OpenVitals keeps itself between two nearby phones over Bluetooth. See [Sync with another phone](device-sync.md).

**Backup**, since 2.20.0, saves your health data, the settings themselves, or both, to one password-encrypted file in a place you pick, with files such as offline maps if you choose, and restores from such a file after showing what it holds. A restore adds what the phone lacks and deletes nothing; restored settings replace the phone's, apart from the app lock, paired devices and home-screen widgets. See [Backup](backup.md).

## Health Connect

Health Connect settings show permission categories, missing access, and actions for requesting or opening Health Connect permission management.

OpenVitals asks for read permissions for dashboard and detail views. Write permissions are requested only when a user enters, imports, records, edits, or deletes data that needs them.

Since 2.19.0 a **Local copy** card sits under the Health Connect switch: when the copy OpenVitals keeps of Health Connect was last updated, whether it is still copying your history or everything is synced, how many records it holds and its size, what is waiting to be saved in Health Connect or was refused by it, and **Rebuild from Health Connect**. See [The Local Copy](../app/health-connect.md#the-local-copy).

## App Lock And Screenshots

In Settings, Health Connect:

- **App lock** asks for the phone's own unlock (PIN, pattern, password or biometrics) when OpenVitals starts, and again after a minute in the background. The recent-apps list shows no thumbnail while it is on. On Android 12 and older it also blocks screenshots; on Android 13 and newer it leaves them alone.
- **Block screenshots**, since 2.22.0 ([#465](https://github.com/Hale-MTU/OpenVitals/issues/465)), is off by default and independent of the lock. While it is on, Android keeps every OpenVitals screen, dialog and sheet out of screenshots, screen recordings, screen sharing and casting to a display that is not secure, and the recent-apps list shows no preview. It takes effect at once. Home-screen widgets and notifications belong to the launcher and the system and can still be captured. A [backup](backup.md) that includes settings carries the choice; the app lock stays out of it.

## Data Importers And OpenWatch

Settings provide Data Importers for Apple Health export import and FIT activity/course/workout import, plus the entry point for offline map pack import. Since 2.22.2 Settings, Import & export also has **Medicine names**, where Spain's register of medicines is imported; see [Import a medicine register](../how-to/import-medicine-register.md).

**OpenWatch** says where OpenVitals stands with the [OpenWatch](../../openwatch/index.md) app, which pairs watches and the scale: not installed, waiting for approval, blocked, or connected with the watches it sees, what OpenWatch allows, and when the body profile last synced, with a button to sync it now. See [Smartwatches](smartwatches.md). Up to 2.23.0 there was also **Sensors & devices**, for the Bluetooth LE sensors of a recording; since 2.24.0 they pair in OpenWatch. See [Sensors](ble-sensors.md). Apple Health exports are analyzed first so the user can choose detected categories before anything is written to Health Connect. Import results can be copied or downloaded as a full text report with summary, selected categories, logs, diagnostics, and failure details.

## Diagnostics And App Information

The settings area includes app version information, with the publisher under the version line, "Hale · hale.ngo", diagnostics/support surfaces, and privacy notes.
