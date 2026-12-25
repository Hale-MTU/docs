# GPX/KML/KMZ Route Import

> **Status:** Current implemented behavior.
> **Audience:** Users and contributors.
> **Implementation:** `features/manualentry/activity/routeimport`, `features/activity`.
> **Navigation:** `Screen.SettingsDataImport`, `Screen.ActivityEntry`.
> **Related:** [Feature map](feature-map.md), [FIT files import](fit-files-import.md), [Offline maps support](offline-maps-support.md), [Elevation correction](elevation-correction.md).

OpenVitals can import GPX, KML, KMZ, and TCX files from Activity Entry, preview the result, and save supported activities to Health Connect.

## Supported Formats

- GPX for route tracks and timestamps where present.
- KML and KMZ for route geometry.
- TCX for recorded activities, including indoor ones with no positions.

FIT activity, course, and workout files are imported from Settings, Data Importers. See [FIT files import](fit-files-import.md).

## Imported Series

An imported activity carries the per-second series the file recorded, not just its geometry: heart rate, cadence, speed and, since 2.20.0, power. A TCX file gives power through Garmin's Watts extension, and a FIT file through its power meter's watts; zero is coasting and is kept. The workout's detail draws a Power chart after cadence.

## Import Flow

The user opens Activity Entry and chooses route import, or shares a supported route file with OpenVitals. OpenVitals then shows the detected activity details before the user decides whether to save.

The review can include:

- Activity type.
- Title and notes.
- Start and end time.
- Route preview when usable route points are available.
- Distance and elevation.
- Estimated calories where available.

## Many Files At Once

Settings, Data Importers can import several route files in one go, straight to Health Connect without the review. Since 2.24.0 that picker also takes FIT files and ZIP files:

- Each workout file in a ZIP is imported in turn, subfolders included. A ZIP inside a ZIP is not opened.
- A file can be up to 15 MiB. A ZIP can hold up to 1,024 entries and unpack to 48 MiB, counting the files the import ignores.
- A file that cannot be read, or has no times of its own, fails alone and the others go on.

To import everything in a folder, see [Import a workout folder](fit-files-import.md#import-a-workout-folder).

## Saved Data

When saved, OpenVitals writes supported Health Connect exercise session data and related records such as route, distance, elevation, heart rate, cadence, speed, power, active calories, and total calories where permissions and data allow. Since 2.21.0 a file with a route stores its distance a minute at a time and, when the file has no speed of its own, its speed along the route, the way a recorded activity does; see [Recording of activity](activity-recording.md#what-a-gps-activity-stores).

When elevation correction is on and imported tiles cover the whole route, the file's altitudes are replaced by tile heights before the elevation gain is computed. See [Elevation correction](elevation-correction.md).

## Export

Every workout can be exported from the Export workout card on its detail screen. A workout with a GPS route offers two groups: **With the GPS route** has GPX, KMZ, and a FIT that carries the route, altitude and distance beside heart rate, speed, cadence and power; **Without the GPS route** has TCX, CSV, and a FIT with the session's totals and its heart rate, speed, cadence and power samples, and no location. A workout without a route offers the second group only.

Since 2.23.0 a route breaks where the recording broke it: wherever two points are further apart than "New route segment after gap" (200 m by default), a GPX export starts a new track segment and a KMZ export a new track of its MultiTrack, the route's map leaves the gap open, and the splits under Route analysis leave out the leg across it. Health Connect keeps no breaks with a route, so they are found again from the route itself with the same setting. With the setting off, a route is one line.

Since 2.20.0 a FIT export writes power on every record and the average and maximum power on each lap and on the session, and a TCX export writes it in Garmin's Watts extension. Up to 2.19.0 the FIT importer read a session's maximum power as its total ascent, so a ride with a power meter could show its peak watts as its climb; each now comes from its own field.

Since 2.21.0 every record of a FIT export carries the distance so far: along the route in the export with the route, otherwise what the exported speeds add up to. Up to 2.20.1 the export without the route had no distance in its records, so Golden Cheetah read each speed as covering no ground and flagged it as inconsistent with the distance and time. Positions still stay out of the file without the route.

### Only A Part Of A Workout

Since 2.24.0, **Trim start or end**, at the bottom of a workout's export card, saves or shares only part of it, for a recording that ran on into the drive home or started too early ([#497](https://github.com/Hale-MTU/OpenVitals/issues/497)). The saved workout does not change. Pick the two ends with the slider, or in 5-second steps, and see the route, time, distance, pace or speed, average heart rate and climb of what is left.

- Every figure is worked out again from the route and samples left, so the distance can differ a little from the recorded one.
- Steps, calories, floors, wheelchair pushes and notes are left out, as they are known only for the whole workout.
- The file name ends in `-trimmed`, so it does not replace the full export.

### Hide Where The Route Starts And Ends

Since 2.24.0, **Hide the start and end of the route**, on a workout's export card, applies to its GPX, KMZ and FIT with the route, saved or shared. The file has no point within 300 m of where the route starts and ends, also where it comes past again later. Its distance is that of the points left, and it has no samples from a hidden stretch, no calories and no notes, since those could say how far away the real start is. What a file can still give away is a square of about 556 m that an end lies in.

The option is not offered when nothing of the route would be left. **Trim start or end**, **Open route in map app** and the export of many workouts do not hide the ends.

### Many Workouts At Once

Since 2.24.0 the export button in the Activities app bar, **Export workout files**, saves many workouts to a folder you pick: the ones in the current view, or all the history Health Connect lets OpenVitals read. Each file is named after the workout's title and start.

FIT, TCX and CSV leave the GPS route out unless you choose FIT with a route. GPX and KMZ always carry it, and skip a workout that has no readable route. GPX can also put all the tracks in one ZIP. Anyone who can open the folder can read the files.
