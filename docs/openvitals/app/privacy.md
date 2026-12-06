# Privacy

OpenVitals is designed as a local-first app. The local Android app is intentionally separate from any connected app work.

OpenVitals is published by Mittetulundusühing Hale (MTÜ Hale), a non-profit association registered in Estonia, registry code 80677610. Privacy contact: [hello@hale.ngo](mailto:hello@hale.ngo).

The local app:

- Does not ship app-level internet permission.
- Does not create OpenVitals cloud accounts.
- Does not upload health data to an OpenVitals server.
- Does not include ads.
- Does not include an analytics SDK.
- Reads supported records through Health Connect, and keeps a local copy of what it reads.
- Writes supported records only after an explicit save, import, record, edit, or delete action.

Local app preferences may include onboarding state, acknowledged permission prompts, unit settings, language, theme, widget order, goals, reminders, Body Energy calibration, timer settings, and display choices.

## The Local Copy Of Health Connect

Since 2.19.0, OpenVitals keeps a copy of the Health Connect records it may read, medical records included, in its own private storage, so a screen opens from the phone's storage instead of waiting on Health Connect and its rate limit.

- The copy holds what Health Connect gave the app and nothing else: the data types you allowed, as far back as Health Connect allows. The one addition is your heart rate added up by the minute from those records, so long ranges open fast.
- It is brought up to date each time the app comes to the foreground, and hourly in the background only while you allow background reads.
- While you pause Health Connect in OpenVitals, the copy is not updated and the screens keep showing what it holds.
- When you take back read access to a data type, the copy of other apps' records of that type is removed. Records OpenVitals wrote stay, as they do in Health Connect.
- The copy stays in the app's private storage, which Android encrypts as it does Health Connect's. It is left out of cloud backup and out of a transfer to a new phone: the new phone builds its own from Health Connect.

See [The Local Copy](health-connect.md#the-local-copy) for what the Settings card shows.

## Health Connect Records

Health Connect is the source of truth. OpenVitals reads Health Connect records to show dashboard summaries, detail screens, readiness, statistics, achievements, and insights.

Manual entries are saved back to Health Connect only when the user chooses to save them. Supported Apple Health export records are written to Health Connect only when the user imports an export file from Settings. OpenVitals-created records can be edited later; records created by other apps remain read-only.

Apple Health exports are analyzed locally before the user chooses which categories to import. Import reports are generated locally when the user runs an import and chooses to copy or download the report. They hold counts, selected categories, reasons and the importer's log with error text masked, and no record's value or time, no names, no file names and no file locations, so they can be shared to get a problem looked into.

## Medical Records

On Android 14 and newer, where Health Connect offers medical records, OpenVitals can show, import and export them. Health Connect stores them in the FHIR format.

- OpenVitals asks for medical permissions only inside its Medical records area, never together with other permissions. Each category has its own permission.
- Records are shown as Health Connect holds them. OpenVitals does not interpret them.
- You can scan a health card's QR code with the camera. OpenVitals asks for the camera only when you tap Scan, reads each picture on the device, and keeps none.
- Imports read a file you pick on the device. Exports are files created on the device, and leave it only if you save or share them. The import report counts what was written, held back or refused, by record type and reason, and holds none of your records' content.
- Medical records are in the local copy of Health Connect like every other record (see above).
- When you import a file, you can choose to keep a copy in the app's private storage. The choice starts off every time. Kept copies are not backed up.
- Sync with another phone copies all your medical records when you select that category on both phones. Kept copies travel only with its Files category, which is off unless you choose it.

## Sensitive Data

Cycle tracking uses sensitive Health Connect records and is shown only after cycle permissions are granted explicitly.

Medications you track are kept in OpenVitals' own database, not in Health Connect, apart from the record a tracked medication gets in medical records. They leave the phone only with the Medications category of Sync with another phone, or in a health report you export. They are not offered to other apps, a reminder names no medication on the lock screen, and the home screen widget names none. See [Medications](../features/medications.md#privacy).

Workout route previews require manual Health Connect approval in some cases. GPS recording requires location permission because OpenVitals needs location points to build the route. Imported PMTiles or Mapsforge map packs stay local on the device.

## OpenWatch On The Same Phone

If [OpenWatch](../../openwatch/index.md) is installed, OpenVitals talks to it inside the phone, with no network. The body profile and the daily water goal are kept the same in both apps, your units go to OpenWatch, the dashboard shows the watch OpenWatch syncs, and during a recording the watch's heart rate comes from OpenWatch. OpenWatch lists OpenVitals under its Connected apps, where any part of this can be switched off.

While Correct altitude from tiles is on, the elevation tiles you imported are also handed to OpenWatch, which keeps a copy and corrects the altitude a Garmin watch recorded with them. The tiles are public terrain data: they say which regions you have tiles for, nothing else. Switching the correction off, or deleting a tile, removes it from OpenWatch too. See [Elevation correction](../features/elevation-correction.md#watch-activities-from-openwatch).

## Sharing With Other Apps

Another app on your phone can read OpenVitals data only if all of this is true:

- you turned on Settings, Share with other apps. It is off by default;
- the app asked Android for a kind of data, and you allowed it in Android's own dialog. There are 11 kinds, each asked for on its own.

OpenVitals stays offline either way, but an app you allow can send what it reads elsewhere, and its own privacy policy applies. Medical records and the cycle journal's notes are never shared, and another app cannot change anything. See [Share with other apps](../features/data-sharing.md).

This is in OpenVitals' nightly builds, and in its releases after 2.17.0.

## Permission Details

See [Permissions](permissions.md) for the current permission list and why each group is requested.
