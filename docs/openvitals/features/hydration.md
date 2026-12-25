# Hydration

> **Status:** Current implemented behavior.
> **Audience:** Users and contributors.
> **Implementation:** `features/hydration`, `features/hydration/reminders`, `features/manualentry/hydration`, `data/repository/HydrationRepository.kt`.
> **Navigation:** `Screen.Metric`, hydration entry routes, widget `HYDRATION`, `ManualEntryWidgetId.HYDRATION`.
> **Related:** [Feature map](feature-map.md), [Beverage logging and caffeine](beverage-logging-and-caffeine.md), [Reminders](reminders.md).

The hydration feature owns the period-based hydration detail screen and the hydration reminders.

## What It Shows

Hydration can show:

- Daily hydration totals.
- Period totals and trends.
- Goal progress.
- Previous-period comparison and baseline context.
- Hydration entries, including entries created from beverage logging.
- Nutrition-only drinks: a drink logged in OpenVitals without water, or another app's nutrition record that carries caffeine or a known drink's name. Records OpenVitals imported from Apple Health or synced from another phone count as another app's, so a meal from them never shows as a drink and an imported "Coffee" does not count towards your frequent drinks. Logged foods, typed nutrition totals and CSV rows never show as drinks.
- Since 2.24.0, another app's drink that is both a hydration and a nutrition record once, as the hydration record, when both have the same start and end ([#405](https://github.com/Hale-MTU/OpenVitals/issues/405)). A nutrition-only drink from another app shows no amount.
- Data confidence and source labels.
- A Reminders row that says whether the reminders are on, or what keeps them from showing, and opens them in Settings, Reminders.

## Detail Pattern

Hydration follows the canonical metric detail model:

- Day, week, month, and year ranges.
- Selected anchor date.
- Previous/next navigation and calendar selection.
- Pull to refresh.
- Reorderable detail sections.
- Selected-day charts and entry history.

OpenVitals-created hydration entries can be edited or deleted from the relevant entry flow. External Health Connect records remain read-only.

## Goal

The daily hydration goal is set in Settings, Nutrition, in the app's unit system. It drives goal progress and streaks, and is the point at which hydration reminders pause for the day.

It also sets when hydration counts as behind in [Daily readiness](daily-readiness.md#hydration). Since 2.21.0, if you do not log what you drink, hydration stops counting there by itself after a week with nothing logged, or you can turn off **Count hydration** in Settings, Recovery.

## Drink Sizes On A Garmin Watch

Since 2.19.0, Settings, OpenWatch has a card for the three drink sizes a Garmin watch's hydration widget offers, shown while [OpenWatch](smartwatches.md#with-openwatch-installed) shares settings with OpenVitals. They are typed in the hydration unit and kept in whole millilitres, 1 to 5,000 each. Saved sizes go to OpenWatch, which gives them to the watch when it next asks, at its next sync; removing them goes too. Sizes never chosen here do not cross, and without them OpenWatch leaves the sizes set on the watch or in Garmin Connect alone. They are separate from the drink presets, which are per drink type and stay on the phone. This needs OpenWatch's release after 0.6.0.

## Reminders

With [OpenWatch](smartwatches.md#with-openwatch-installed) installed, the daily goal is kept the same in both apps, and a goal changed in OpenWatch re-plans the reminders.

Hydration reminders are local notification reminders, set in Settings, Reminders since 2.22.2 (before, on the hydration screen). The feature stores reminder preferences locally, checks notification permission on supported Android versions, and does not create Health Connect records when reminders fire.

## Related Features

- [`beverage-logging-and-caffeine.md`](beverage-logging-and-caffeine.md): drink logging, hydration multipliers, caffeine, and nutrition defaults.
- [`reminders.md`](reminders.md): shared reminder behavior for hydration and mindfulness.
