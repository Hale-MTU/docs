# Privacy

OpenVitals is designed as a local-first app. The local Android app is intentionally separate from any connected app work.

OpenVitals is published by Mittetulundusühing Hale (MTÜ Hale), a non-profit association registered in Estonia, registry code 80677610. Privacy contact: [hello@hale.ngo](mailto:hello@hale.ngo).

Since 2.23.0 the app shows this policy, as the installed version shipped it, under Settings, View privacy policy, with no browser and no connection.

The local app:

- Does not ship app-level internet permission.
- Does not create OpenVitals cloud accounts.
- Does not upload health data to an OpenVitals server.
- Does not include ads.
- Does not include an analytics SDK.
- Reads supported records through Health Connect, and keeps a local copy of what it reads.
- Writes supported records only after an explicit save, import, record, edit, delete, sync, or restore action.

Local app preferences may include onboarding state, acknowledged permission prompts, unit settings, language, theme, widget order, goals, reminders, Body Energy calibration, timer settings, and display choices.

OpenVitals opts out of Android's cloud backup. When you move to a new phone, Android can copy the app's data across. The local copy of Health Connect, crash, import and sync reports and, since 2.24.0, recordings in progress and drafts you have not saved stay on the old phone.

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

Manual entries are saved back to Health Connect only when the user chooses to save them. Supported Apple Health export records are written to Health Connect only when the user imports an export file from Settings. OpenVitals-created records can be edited later; records created by other apps remain read-only. A dose you mark as taken of a medication you gave nutrients to, such as the vitamin D in a vitamin tablet, is written as a nutrition record under the medication's name; taking the dose back or skipping it deletes the record, and apps you allow to read nutrition in Health Connect can see these records.

Apple Health exports are analyzed locally before the user chooses which categories to import. Import reports are generated locally when the user runs an import and chooses to copy or download the report. They hold counts, selected categories, reasons and the importer's log with error text masked, and no record's value or time, no names, no file names and no file locations, so they can be shared to get a problem looked into.

## Medical Records

On Android 14 and newer, where Health Connect offers medical records, OpenVitals can show, import and export them. Health Connect stores them in the FHIR format.

- OpenVitals asks for medical permissions only inside its Medical records area, never together with other permissions. Each category has its own permission.
- Records are shown as Health Connect holds them. OpenVitals does not interpret them.
- You can scan a health card's QR code with the camera. OpenVitals asks for the camera only when you tap Scan, reads each picture on the device, and keeps none.
- Imports read a file you pick on the device. Exports are files created on the device, and leave it only if you save or share them. The import report counts what was written, held back or refused, by record type and reason, and holds none of your records' content.
- Medical records are in the local copy of Health Connect like every other record (see above).
- When you import a file, you can choose to keep a copy in the app's private storage. The choice starts off every time. Kept copies are left out of Android's own backup; an OpenVitals [backup](#backup) holds them only when you tick its Files checkbox.
- Sync with another phone copies all your medical records when you select that category on both phones. Kept copies travel only with its Files category, which is off unless you choose it.

## Sensitive Data

Cycle tracking uses sensitive Health Connect records and is shown only after cycle permissions are granted explicitly.

Medications you track are kept in OpenVitals' own database, not in Health Connect, apart from the record a tracked medication gets in medical records. Since 2.22.0 that includes how much of one you have left, when you count it. They leave the phone only with the Medications category of Sync with another phone, in a [backup](#backup) you save, or in a health report you export. They are not offered to other apps, a reminder names no medication on the lock screen, and the home screen widget names none. See [Medications](../features/medications.md#privacy).

Your notes on sleep are kept in OpenVitals' own database, not in Health Connect, filed under the night they were written on. They leave the phone only with the Sleep category of Sync with another phone or in a [backup](#backup) you save, and are never offered to other apps.

Workout route previews require manual Health Connect approval in some cases. GPS recording requires location permission because OpenVitals needs location points to build the route. Imported PMTiles or Mapsforge map packs stay local on the device.

## OpenWatch On The Same Phone

If [OpenWatch](../../openwatch/index.md) is installed, OpenVitals talks to it inside the phone, with no network. The body profile and the daily water goal are kept the same in both apps, your units go to OpenWatch, the dashboard shows the watch OpenWatch syncs, and during a recording the watch's heart rate comes from OpenWatch. Since 2.23.0, during a recording OpenVitals also tells OpenWatch, about once a second, where it stands: the time, the distance, the speed, the climb and, with a calorie goal, the calories, so a Huawei band that can display a phone's workout shows it. OpenWatch keeps none of it. A Huawei band that shows the workout sends its cadence back, recorded with the activity like a foot pod's. A heart rate another app already writes to Health Connect, such as AirPods' through LibrePods, is shown and counted in the workout but not written again. OpenWatch lists OpenVitals under its Connected apps, where any part of this can be switched off.

From 2.24.0, and in nightly builds before it, all of a recording's sensors come from OpenWatch, and OpenVitals connects to none itself: besides the heart rate of a watch, band or strap, a bike's power, cadence, speed and wheel distance, and a foot pod's speed and cadence. They are recorded with the activity. A strap's heart rate, which OpenWatch writes to Health Connect itself, is not written again. The readings stop when the recording ends. While a recording's setup screen is open the same readings come, so it can show what is connected; none of them is kept. See [Sensors](../features/ble-sensors.md).

Since 2.20.0 OpenVitals also reads your runs' dynamics from OpenWatch, which works them out from a Wear OS watch's motion sensors: cadence, step time variation, estimated ground contact and flight time, the impact at the wrist, arm swing and carriage, and the difference between the two sides, a row per minute of a run. They are read for the last 90 days and kept in OpenVitals' own storage on the phone, since Health Connect has no record type for them, so a run's detail can show them beside your usual ones. Switching this off in OpenWatch stops new ones coming; what was kept stays until you clear the app's data. See [Running dynamics](../features/activity-metrics.md#running-dynamics).

Since 2.22.3, the ECGs you recorded on a Wear OS watch, with their traces, heart rate and the watch's description of the rhythm, are read from OpenWatch only while you build a [health report](../features/health-report-export.md) that includes them, and only into that report's PDF. OpenVitals keeps none of them, and needs OpenWatch's separate ECG permission for it.

While Correct altitude from tiles is on, the elevation tiles you imported are also handed to OpenWatch, which keeps a copy and corrects the altitude a Garmin watch or a Huawei band recorded with them. The tiles are public terrain data: they say which regions you have tiles for, nothing else. Switching the correction off, or deleting a tile, removes it from OpenWatch too. See [Elevation correction](../features/elevation-correction.md#watch-activities-from-openwatch).

## Sync With Another Phone

Sync copies Health Connect records from one phone to another over a paired Bluetooth link. When the categories are selected on both phones, it also copies what OpenVitals keeps itself: the cycle journal, your notes on sleep, the medications you track with their schedules and dose log, the drinks and foods you created, the markers and navigation samples kept with a workout, and the reminders to book a planned visit; and, only when you choose Files, the medical documents you kept, offline map packs and elevation tiles. Before any record moves, both phones show the same six-digit code, and you confirm on both that they match. The records then travel encrypted with a key made for that one sync, on top of Bluetooth's own encryption. No server or account is involved. See [Sync with another phone](../features/device-sync.md).

## Backup

Since 2.20.0, Settings, Backup writes one file to a place you pick in Android's file picker: the phone, a card, a USB drive, or an app that offers a place there. It holds what Sync with another phone carries and, if you choose, the app's settings (not the app lock, paired devices or permission state) and files such as kept medical documents and offline maps.

- The file is encrypted with AES-256-GCM under a key made from your password (PBKDF2-HMAC-SHA256). Without the password nothing in it can be read, apart from the fact that it is an OpenVitals backup and how large it is.
- The password is never stored or logged, and it cannot be recovered.
- The file is made on the phone and goes only where you save it. OpenVitals sends it nowhere, and has no internet permission to do so. Anyone with both the file and its password can read the health data in it.
- A restore reads a file you pick, checks all of it first, and writes its records into Health Connect and the app's own storage, and its settings into the app's preferences.
- Skin temperature, which OpenVitals otherwise only reads, has a write permission for a restore and for Sync with another phone; it is asked for there and nowhere else.

See [Backup](../features/backup.md).

## Sharing With Other Apps

Another app on your phone can read OpenVitals data only if all of this is true:

- you turned on Settings, Share with other apps. It is off by default;
- the app asked Android for a kind of data, and you allowed it in Android's own dialog. There are 11 kinds, each asked for on its own.

OpenVitals stays offline either way, but an app you allow can send what it reads elsewhere, and its own privacy policy applies. Medical records, your notes on sleep and the cycle journal's notes are never shared, and another app cannot change anything. See [Share with other apps](../features/data-sharing.md).

This is in OpenVitals' nightly builds, and in its releases after 2.17.0.

## Permission Details

See [Permissions](permissions.md) for the current permission list and why each group is requested.
