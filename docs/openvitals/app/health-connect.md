# Health Connect

Health Connect is Android's on-device health data store. OpenVitals reads records from Health Connect and writes only entries the user explicitly saves, imports, records, edits, or deletes.

OpenVitals does not replace Health Connect and does not keep a separate cloud copy of health records. Since 2.19.0 it keeps a local copy on the phone of what it may read, so its screens open without waiting on Health Connect; see [The Local Copy](#the-local-copy).

## Read Coverage

OpenVitals can show these Health Connect areas when permission and data are available:

- Activity: steps, distance, exercise sessions, floors climbed, elevation gain, wheelchair pushes, active calories, total calories, speed, power, cadence, planned exercise, and workout routes.
- Sleep: sessions and sleep stages.
- Heart: heart rate, resting heart rate, and HRV.
- Body: weight, height, BMI, body fat, lean mass, basal metabolic rate, bone mass, and body water mass.
- Hydration and nutrition: hydration totals, beverages, calories in, meals, macros, caffeine, and supported nutrients.
- Mindfulness: mindfulness sessions when the installed Health Connect provider supports them.
- Vitals: blood pressure, SpO2, respiratory rate, body temperature, VO2 max, blood glucose, and skin temperature.
- Cycle: menstruation, ovulation tests, cervical mucus, basal body temperature, intermenstrual bleeding, and sexual activity when cycle permissions are granted.

## Write Coverage

OpenVitals writes to Health Connect only from explicit entry, recording, edit/delete, import, sync, or restore workflows:

- Hydration and beverage entries.
- Nutrition records for explicitly saved carbohydrate totals, caffeine, and a drink's nutrients, every one Health Connect stores since 2.20.0.
- Sleep sessions from supported imports.
- Exercise sessions and optional route, distance, elevation gain, active calories, total calories, speed, power, and cadence records where supported.
- Heart rate and resting heart rate from supported imports or recordings where compatible.
- Weight, height, body fat, lean body mass, BMR, bone mass, body water mass, floors climbed, wheelchair pushes, nutrition, VO2 max, blood glucose, and cycle records from supported imports where Health Connect allows them.
- Mindfulness sessions.
- Blood pressure, SpO2, respiratory rate, and body temperature.
- The records another phone sends in [Sync with another phone](../features/device-sync.md), or a [backup](../features/backup.md) restore brings back. Since 2.20.0 these include skin temperature, whose write permission OpenVitals asks for only there.

Large Apple Health imports run as explicit user-started background work with progress notifications while records are scanned and written.

## Medical Records

Where Health Connect offers medical records, OpenVitals reads and writes them in the FHIR format:

- Read: vaccines, allergies, conditions, medications, lab results, procedures, visits, vital signs, pregnancy, social history, personal details, and practitioner details. Each category has its own permission.
- Write: records the user imports from a FHIR file or an Apple Health export, records the user types in, and the medications tracked in OpenVitals (see [Medications](/openvitals/features/medications)). OpenVitals deletes only the records and sources it wrote, when the user asks.

Medical records need Android 14 or newer, with a Health Connect module that supports them. Android 13 and older never get them. OpenVitals asks for these permissions only inside its Medical records area, never together with other permissions. See [Medical records](/openvitals/features/medical-records).

## History And Background Access

Health Connect may limit how much historical data an app can read unless Health history access is granted.

OpenVitals can request Health history and background-read access where Android and Health Connect support them. History decides how far back the app's local copy of Health Connect reaches; background read lets it keep that copy up to date while the app is closed. Screens read the copy, so once it is filled they open without asking Health Connect, and a rate limit does not empty them. Filling it the first time reads the newest days of every data type first, then goes back through the history over the next few openings.

Reads that still reach Health Connect are chunked and spaced out to stay inside its rate limits. When Health Connect does refuse a read, the dashboard says so in a banner while a tile waits for it, counts down, and asks again for the tiles it could not fill; a refusal that repeats makes it wait longer each time. Meanwhile a total keeps the last value it had instead of going empty. On Android 13, where Health Connect is a separate app with a stricter limit, a fresh install may take a few minutes to fill every tile.

## The Local Copy

OpenVitals keeps a copy of the Health Connect records it may read, medical records included, in its own private storage on the phone. Screens read the copy instead of asking Health Connect each time, so they open quickly.

- **What it holds.** The records of the data types you allow OpenVitals to read, as Health Connect gave them, as far back as Health Connect allows, and nothing Health Connect did not give. The one addition is your heart rate added up by the minute from those records, so the heart rate statistics of a week, month or year open fast, with the same numbers Health Connect gives.
- **When it is updated.** Each time you open the app, and every hour in the background when you have allowed background reads. What other apps wrote meanwhile arrives with that update. While you pause Health Connect in OpenVitals, the copy is not updated and the screens keep showing what it holds. Since 2.22.2 the Sleep screens and Body Energy, like the dashboard, read again when the copy changes, so a night that arrives late shows at once.
- **Health Connect's own import.** Health Connect's **Import data**, and its restore on a new phone, add records without telling any app. Since 2.22.2 the copy also reads Health Connect again behind what it already holds and stores what it lacks, daily for the newest records and monthly for the whole history, so what an earlier import left out comes back too. Up to 2.22.1 those records stayed out of OpenVitals while Settings said everything was synced, and only **Rebuild from Health Connect** brought them in.
- **A record written again.** An app that replaces a record, such as a sleep tracker rewriting last night, deletes it and writes it again under the same id. Up to 2.22.1 the copy could apply the deletion last: the night vanished from OpenVitals while Health Connect held it, and Body Energy was worked out without it. Since 2.22.2 the record stays, and a night lost this way comes back with the check above, or with **Rebuild from Health Connect**.
- **Saving and importing.** A record you save, edit or import goes to the copy first and is shown at once, then is given to Health Connect straight after. While Health Connect refuses, its rate limit runs, or a write permission is missing, the record waits in the copy, is shown everywhere, and goes to Health Connect later. Imports therefore never pause or stop for Health Connect's rate limit; their records reach Health Connect over the following minutes or hours. Medical records are the exception: they are written to Health Connect directly and copied after.
- **Taking back access.** When you take back read access to a data type, the copy of other apps' records of that type is removed. Records OpenVitals wrote stay, as they do in Health Connect.
- **A new phone.** The copy is left out of a transfer to a new phone and out of cloud backup. The new phone builds its own from Health Connect.

Settings, Health Connect has a **Local copy** card:

- when the copy was last updated, and whether it is still copying your history or everything is synced with Health Connect;
- how many records it holds and how much space it takes;
- that the copy is not updated while Health Connect is paused;
- background read and history access, offered when they are missing: background read keeps the copy up to date while OpenVitals is closed, and history lets it go back further than 30 days;
- how many records are waiting to be saved in Health Connect, with the write permission the waiting ones need;
- the records Health Connect refused, with **Discard refused records**;
- **Rebuild from Health Connect**, which fills the copy again from the start and keeps what is still waiting to be saved.

## Routes

Workout routes are sensitive Health Connect data. Route previews may require manual approval from Health Connect settings.

OpenVitals can import GPX/KML/KMZ route files from activity entries, import FIT activity, course, or workout files from Settings Data Importers into activity review, import PMTiles or Mapsforge map packs for offline route previews, record GPS routes, open saved routes in map apps, and export routes as GPX or KMZ when route data is available.

## Platform Notes

- Android 14 and newer include Health Connect as part of the system.
- Android 13 and older normally need the separate Health Connect app.
- Work profiles do not support Health Connect.
- Mindfulness support depends on the installed Health Connect provider version.
- Medical records need Android 14 or newer and a Health Connect module that supports them.
