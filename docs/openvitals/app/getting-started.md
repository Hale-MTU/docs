# Getting Started

## First Launch

OpenVitals starts with onboarding so users can connect the app to Health Connect and decide which data categories it may read.

The dashboard can work with partial permissions. Activity and Sleep are a small useful starting point. Heart, Body, Nutrition, Hydration, Mindfulness, Vitals, and Cycle can be granted later when those areas are needed.

## Basic Setup

1. Install or enable Health Connect.
2. Open OpenVitals.
3. Review the Health Connect permission categories.
4. Use one-tap setup to grant all requestable permissions, or choose categories individually.
5. Return to the Summary screen and wait for Health Connect data to load.

## If No Data Appears

- Check that another app or device is writing data into Health Connect.
- Open Health Connect settings and confirm OpenVitals has the relevant read permissions.
- Grant Health history access if older records outside the recent access window should be included.
- For route previews, open Health Connect permissions manually and approve workout route access.
- On a first launch OpenVitals fills its local copy of Health Connect, the newest days first and the history over the next few openings. Settings, Health Connect, Local copy says how far it has got. See [The Local Copy](health-connect.md#the-local-copy).
- If Health Connect reports rate limiting while a tile waits for it, the dashboard counts down and asks again by itself; pulling to refresh only spends more of the limit.

## Adding Entries

The Summary dashboard is read-only. Use Log or Add entry when saving a new record to Health Connect.

Supported entry areas include:

- Hydration and beverages.
- Carbohydrates.
- Activity sessions.
- Mindfulness sessions.
- Weight, height, and body fat.
- Blood pressure, SpO2, respiratory rate, and body temperature.

OpenVitals-created entries can be edited or deleted later. Records created by other apps stay read-only in OpenVitals.

The Log grid also opens [Medications](../features/medications.md), which keeps the medications you take, their schedules, reminders and a log of doses in OpenVitals itself, with no Health Connect permission needed.

## Importing Or Recording Activities

Activity entry supports several workflows:

- Create a manual activity.
- Import GPX, KML, KMZ, and TCX files from Activity Entry, or FIT activity, course, and workout files from Settings, Data Importers, then review detected details before saving.
- Import a whole [folder or ZIP of workout files](../features/fit-files-import.md#import-a-workout-folder) at once from Settings, Data Importers, without the review.
- Record a GPS activity from OpenVitals, then review and save it to Health Connect.
- [Download an offline map](../how-to/offline-maps.md) with OpenBridge, or import PMTiles or Mapsforge map packs from Settings.
- Configure the recording dashboard, use Focus mode, keep the screen awake, and record with [the sensors and watches paired in OpenWatch](../features/ble-sensors.md).

GPS recording needs precise location permission. Finished GPS drafts can be discarded before saving.

Recording notifications, Apple Health import progress, and reminders use notification permission on Android versions that require it.

## Home Screen Widgets

After setup, long-press the Android home screen and add an OpenVitals widget for a selected metric, Daily Readiness, Body Energy, Today Vitals, today's medication doses, or quick beverage logging.

Widgets use the same on-device Health Connect data and local derived calculations as the app.

## Importing Apple Health Exports

Settings includes Data Importers for supported Apple Health `export.xml` or `export.zip` records and FIT activity/course/workout files.

Imported records are written into Health Connect after required write permissions are granted. Large imports can continue in the background and show progress while OpenVitals scans and writes records. Records are saved in OpenVitals' local copy of Health Connect first and reach Health Connect from there, so Health Connect's rate limit does not pause or stop an import.
