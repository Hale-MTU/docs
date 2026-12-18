# Health Report Export

> **Status:** Current implemented behavior.
> **Audience:** Users and contributors.
> **Implementation:** `features/reports`, `data/repository/report`, `domain/report`.
> **Navigation:** `Screen.SettingsDataImport`, then `Screen.SettingsReportExport`.
> **Related:** [Feature map](feature-map.md), [Settings and preferences](settings-and-preferences.md), [Heart and vitals](heart-and-vitals.md), [Medications](medications.md).

Health report export builds a PDF of your Health Connect data, read from OpenVitals' [local copy](../app/health-connect.md#the-local-copy) of it: pick the metrics, a detail level, and how far back to go, and OpenVitals produces a document you can hand to a doctor or keep for your records. The report is generated entirely on the device with the platform's own PDF engine - nothing leaves the phone unless you share it.

## Building a Report

1. **Pick metrics.** All exportable metrics your Health Connect provider supports are listed, grouped by section.
   Under Nutrition, after hydration, calories in, protein, carbohydrates, fat and caffeine, every other nutrient Health Connect stores is listed under the nutrition screen's own headings: Carbohydrates (dietary fibre, sugar), Fats (energy from fat, the fatty acids, cholesterol), Vitamins and Minerals. Each is a metric of its own. Ticking a heading ticks its whole group, or clears it when all of it is already ticked. Select all leaves these nutrients out, so a full report gains only the ones you ask for, and keeps any you had already ticked.
2. **Pick detail and range.** Daily, weekly, or monthly buckets; a preset lookback (30, 90, 180, or 365 days) or a custom start and end date. Where Health Connect offers medical records, a **Medical records** option sits under the metrics; Select all never ticks it, and a report can hold medical records alone. Once a medication is tracked in OpenVitals, a **Medications** option sits there too. It needs no access, Select all never ticks it, and on its own it makes the report a list of medications, titled Medications. **Export the list as a PDF** on the [medications](medications.md) screen opens the builder with that option ticked and nothing else.
   Since 2.22.3, while OpenWatch lets OpenVitals read its ECGs (OpenWatch's Connected apps screen), an **ECG recordings** option sits there as well. It is never ticked by Select all, and it appears or goes as that grant changes.
   Since 2.21.0, while Blood pressure is ticked, a **Blood pressure** choice keeps all day (the default), morning and evening, mornings only, or evenings only, in the hours set in Settings, Vitals, which it names; see [Blood pressure by time of day](heart-and-vitals.md#blood-pressure-by-time-of-day). It is not remembered, so two reports give the mornings and the evenings apart.
3. **Build.** Progress shows the metric being read, and the build can be cancelled. A metric that fails or times out costs its own section, never the report.
4. **Share or save.** The finished PDF can be shared to any app or saved through the system file picker.

## What the PDF Contains

Every metric gets a chart (bars for totals, a min-max banded trend line for averages), a stats strip, and a data table. Metrics with more structure get clinical sections:

- **Blood pressure:** when the builder kept part of the day, a line under the chart names it with its hours, and the chart, statistics and tables hold only those readings. Then separate systolic and diastolic statistics; since 2.21.0 the morning, evening and combined averages, each named with the hours set in Settings, Vitals, with the average pulse of the readings saved with one; averages by meal context; and every reading listed with its time, value, meal context, body position and cuff location, plus a pulse column when any reading carries one. Contexts chosen at entry are shown as such; estimated ones are marked. The same reading written twice to Health Connect is printed once.
- **Blood glucose:** averages by relation to meal, fasting first. Continuous-monitor volumes fall back to the daily chart.
- **Workouts:** totals per activity type and the full session list.
- **Sleep:** average bedtime and wake-up, the deep/REM/light/awake stage mix, and one row per night.
- **Cycle tracking:** the cycle-day chart, length statistics over completed cycles, a table per cycle, bleeding and pain counts, symptom counts on and off bleeding days, the notes, and a disclaimer. The cycles come from Health Connect; the subjective fields come from the day log kept on the phone.
- **Body metrics** show their change over the range; **body temperature** lists every reading.
- **Skin temperature** is printed as a signed variation from the device's baseline, the way the [skin temperature screen](heart-and-vitals.md#skin-temperature) shows it, not as a temperature.
- **Nutrient breakdown:** each nutrient gets the same chart, stats and table as any other metric, printed in the unit a nutrition label uses: fibre, sugar and the fats in g; sodium, potassium or vitamin C in mg; vitamin D, B12 or selenium in µg; energy from fat in kcal. Amounts under ten keep one decimal.
- **Medical records**, when chosen, come after the metrics: every allergy, condition and medication with its recorded status, a medication's dosage beside its name (the dosage as the record words it, else the dose each time), and the vaccines and lab results dated in the range, labs with their value and the flag the lab set. Records are shown as received. See [Medical records](medical-records.md).
- **Medications**, when chosen, come after the medical records: the medications tracked in OpenVitals that were being taken at some time in the range, by name with their strength. Those still in use show how they are taken, in words; those archived, or past their last day, show that day. Each has three counts for the range: doses taken, skipped, and not logged. A dose not logged came due with nothing said of it, which is not proof that it was missed, and the section says so. No share of doses taken is worked out. A medication that began after the range or ended before it is left out. See [Medications](medications.md).
- **ECG recordings**, when chosen, come last (since 2.22.3): the ECGs a Wear OS watch recorded on the range's days, read from OpenWatch while the report builds and kept nowhere but in the PDF. Each has a line with its time, the heart rate the watch counted and the watch's words for its rhythm, then its trace in six-second rows on ECG paper at 25 mm/s, true to time when printed at 100 %. The height is relative, not a voltage: the trace is flattened so a typical beat is 12 mm tall, and a recording whose largest swing would leave its row is drawn smaller, never cut off. A missing sample leaves a gap. A note says the strips are one lead from a watch and that the heart rate and rhythm are the watch's, not a medical finding.

## Honest About What Is Missing

The report says so, in print, when something could not be included: metrics without read permission, a range truncated by the missing history permission, a cancelled build, or a metric whose read failed. When the ECGs cannot be read from OpenWatch (the grant taken back, the link lost while building), the build fails instead of printing that none was recorded. The medical section asks for no permission; it uses the medical access already given and names the categories it could not fully read.
