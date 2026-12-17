# Home Screen Widgets

> **Status:** Current implemented behavior.
> **Audience:** Users and contributors.
> **Implementation:** `features/homewidgets`.
> **Navigation:** Android launcher widget configuration activities; dashboard widgets in `DashboardWidgetId`.
> **Related:** [Feature map](feature-map.md), [Health Connect metrics dashboard](health-connect-metrics-dashboard.md), [Daily readiness](daily-readiness.md), [Medications](medications.md).

OpenVitals provides Android home screen widgets for quick health summaries, today's medication doses, and fast beverage logging.

## Widget Types

- Daily Readiness.
- Body Energy.
- Today Vitals.
- Configurable metric summary widgets.
- Quick beverage logging widgets.
- Cycle.
- Medications.
- Start workout.

Metric widgets are configured when the widget is added. They show selected OpenVitals dashboard metrics without turning the launcher widget into a second dashboard screen.

## The Widget Picker

Since 2.22.2, on Android 15 and later, the launcher's widget picker shows each OpenVitals widget as it looks, in your language and units, filled with made-up values for a plausible day. The picker never shows your data. Android 8 to 14 show the app icon instead.

The previews are made when OpenVitals starts, once for each app version, language and units. Android limits how often an app may set them, so a preview it refused is set at a later start.

## Today Vitals Widget

Since 2.22.2 the Today Vitals widget keeps its large text only where every row fits, at your font size. Up to 2.22.1 it cut off its last rows at its two smallest sizes.

## Cycle Widget

The cycle widget starts concealed. Revealed, it shows the recorded cycle day, the estimated range of the next period, and whether today is logged. It never shows notes, symptoms, mood, or energy, and it redraws after midnight. Tapping it opens the Log chooser for today. See [Cycle tracking](cycle-tracking.md).

## Medications Widget

Since 2.19.0 the medications widget shows one figure for today: the doses that came due with nothing said of them, else the time of the next dose, else how many were taken. Made taller, it adds a line for each time of the day with how it stands: taken, skipped, not logged or upcoming. Since 2.22.2 a dose due before its medication was added, marked [Before you added it](medications.md#schedules) in the app, is left out until it is logged. A tap opens the [medications](medications.md) screen, where a dose is logged; the widget logs nothing itself.

It shows no medication names. A home screen is seen by whoever is near the phone, and the times are enough for the person who takes them.

It is redrawn when a medication or a dose changes, whoever changed it (a screen, a reminder's button, a sync), at local midnight, and at the regular widget refresh. Between those it can be behind the clock: a dose that came due ten minutes ago may still read as upcoming. Its data is the app's own, so it needs no Health Connect permission and is drawn even where Health Connect is not available.

## Start Workout

A 1x1 widget since 2.18.0, labelled Start workout: one tap opens the recording setup, as the dashboard's Start workout does. With a recording already running it opens that recording instead of a second setup. It shows no data, so it never refreshes and does not keep the background refresh scheduled.

## Quick Beverage Logging

The quick beverage widget can be configured for a saved drink choice. It is meant for repeated entries such as water, coffee, tea, or another frequently used beverage.

When a beverage is logged, OpenVitals writes the supported hydration, caffeine, and nutrition values through the same explicit entry flow boundaries used inside the app.

## Data Source

Widgets read from Health Connect-backed repositories and local derived calculations. Health Connect remains the source of truth for health records, while local preferences store widget configuration and display choices.

## Refresh Behavior

Widgets refresh from the same app-local data paths used by the dashboard and detail screens. Since 2.20.0 a widget is not bound to its refresh interval alone:

- **When it is placed**, it is drawn at once from the [local copy of Health Connect](../app/health-connect.md#the-local-copy). This needs no background-read permission once the copy holds your whole history; while the copy is still filling and that permission is missing, the tile waits for the app to be opened.
- **While the app is in use**, every placed widget is redrawn when the app comes to the front, which a tap on a widget also does, and each time the copy takes something new from Health Connect. So a tile and the screen behind it show the same number.
- **While the app is closed**, a background job redraws every widget on the interval chosen in Settings > Display (15, 30, 60 or 120 minutes; 30 by default), with Android choosing the exact moment, and at local midnight.

If permissions are missing, data is unavailable, or Health Connect cannot be reached, widgets show a limited state instead of inventing values.

## Privacy

Home widgets stay on device. OpenVitals does not upload widget data to an OpenVitals server.
