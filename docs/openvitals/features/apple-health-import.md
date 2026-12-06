# Apple Health Import

> **Status:** Current implemented behavior.
> **Audience:** Users and contributors.
> **Implementation:** `features/imports/applehealth`.
> **Navigation:** `Screen.SettingsDataImport`, settings section `DATA_IMPORT`.
> **Related:** [Feature map](feature-map.md), [Settings and preferences](settings-and-preferences.md), [Permissions](../app/permissions.md).

OpenVitals can analyze supported records from Apple Health exports, let the user choose which categories to import, and then write the selected Health Connect-compatible records with duplicate checks, route handling, and a downloadable full report.

## Input Files

The import starts from Settings and accepts Apple Health `export.xml` or `export.zip` files. Zipped exports may also contain Apple workout route files under `workout-routes/*.gpx`; these are matched to `WorkoutRoute` file references in `export.xml`.

Large exports run as user-started background work so the import can continue after leaving the Settings screen.

## Analyze And Import Flow

The app scans the export with a streaming SAX parser rather than loading the whole XML document into memory. External DTD/entity loading is disabled so Apple export doctypes do not force network or grammar resolution, and Apple date strings keep their timezone offsets when records are mapped to Health Connect.

The first pass is analysis-only. Before decompression, OpenVitals copies the compressed export atomically into app-private storage, flushes it to disk, and verifies the copied byte count against the document provider's advertised size when one is available. Analysis then reads that stable local copy, and a successful copy is reused by the background import instead of reading the provider again. A short provider copy fails before multi-gigabyte XML inflation begins; any analysis failure clears the staged file so retrying cannot reuse it.

The analyzer streams the staged export, maps Apple types to import categories, and shows detected import categories such as workouts and routes, activity metrics, heart, sleep, body, vitals, nutrition, hydration, mindfulness, and cycle tracking. Nothing is written to Health Connect during this pass, and the analyzer does not parse GPX route geometry or construct Health Connect records just to build the checkbox menu. Analysis only needs each record's Apple type, so it skips parsing timestamps, metadata, and numeric values. It streams `export.xml` directly from the compressed local copy without extracting a multi-gigabyte temporary XML file, keeping memory and storage use bounded by the compressed export plus streaming buffers.

After analysis, the user can select or unselect categories with checkboxes. The import pass then re-parses the same export and writes only converted records whose Health Connect target category is selected. Known unselected record types are counted directly at the SAX boundary using a shared lightweight skip marker: the importer does not parse their dates and values, allocate metadata maps, build conversion objects, or construct Health Connect records. Distance and active-energy samples are the narrow exception when selected workouts need them for overlap protection. Workout GPX entries are parsed only when **Workouts and routes** is selected; otherwise the importer streams `export.xml` and stops reading the ZIP as soon as that entry is complete. In Apple's normal export ordering, where workout routes follow `export.xml`, later unselected damaged routes therefore cannot fail a Sleep, Body, Vitals, Nutrition, Hydration, or Mindfulness import. A nonstandard archive that puts entries before `export.xml` still has to be traversed sequentially to locate it. This keeps allocation and memory pressure proportional to selected data even though every XML element must still be traversed.

If a ZIP ends unexpectedly while the full import is reading a `workout-routes/*.gpx` entry, OpenVitals can continue only when `export.xml` was already copied intact. It imports the health records and any workout routes parsed before the damaged entry, marks workout routes as incomplete in the result, and records a `route_archive_truncated` diagnostic in the report. Workout sessions whose referenced GPX files were unavailable are imported without route geometry and listed under **Activities Requiring Manual Route Import** with their Apple activity type, time range, and missing file path so the user can identify them for manual recovery. The damaged route and remaining ZIP entries are unavailable. Damage before `export.xml` is complete still fails the import rather than accepting partial health data.

The importer requests required Health Connect write permissions before writing accepted records into Health Connect. Large exports are processed with targeted lookups and time-window chunking to reduce memory pressure. Progress and result counts are shown while the import runs.

Import progress is split into explicit stages: scanning the export, converting records, checking duplicates, writing records, and building the report. During the import pass, the determinate percentage uses raw elements scanned against the total measured during analysis, so long stretches of unselected records still advance visibly. Selected-record preparation and imported counts remain visible alongside it. The worker adds periodic progress heartbeats to the downloadable report, and the report logs start and finish entries for each stage, including batch counts where available, so a slow scan can be distinguished from a stalled worker.

Parsing/converting and the Health Connect duplicate-check/write steps run concurrently on a producer/consumer pipeline instead of blocking each other: while one batch of converted records is being checked and written, the parser keeps reading and converting the next batch. Health Connect duplicate lookups for a batch also run as several bounded concurrent queries instead of one at a time. Both changes shorten wall-clock import time without changing which records get imported, deduplicated, or skipped.

Result summaries can include parsed, imported, duplicate, not selected, unsupported, skipped, and failed counts.

Since 2.19.0 the records are saved in OpenVitals' [local copy of Health Connect](../app/health-connect.md#the-local-copy) at the speed they are read, and handed to Health Connect from there, during the import and after it, in batches Health Connect takes. Health Connect's rate limit and its limit on how much one call may carry therefore no longer stop an import: a large export that failed with "call quota exceeded" or "Records chunk size exceeded the max chunk limit" now finishes. The imported count is what was saved in OpenVitals; the records reach Health Connect over the following minutes or hours, and Settings, Health Connect, Local copy shows what is still waiting.

## Supported Areas

Supported imports cover activity, heart, body, hydration, nutrition, sleep, mindfulness, vitals, and cycle records where Health Connect has compatible record types and write permissions are granted.

Unsupported or incompatible records are skipped with diagnostics rather than forcing partial data into the wrong Health Connect type.

A value Health Connect does not accept, such as a basal metabolic rate above 10,000 kcal a day or a systolic blood pressure above 200 mmHg, fails only its own sample, or the logged meal it belongs to: the report counts it as failed with the reason, and the rest of the import carries on. Apple Health stores basal energy as energy over a time span and Health Connect as a rate, so a sample in which an app logged a whole day's basal energy over one hour reads far above that limit.

An import that stops part way keeps a checkpoint after every written batch. Importing the same file again with the same categories picks up from there, and records already written are found by their `clientRecordId` and not written twice.

Clinical records are not part of this import. The analysis counts the export's `ClinicalRecord` entries, and where Health Connect offers medical records, a card under the Apple Health card says how many. It opens the medical records import on the same file, with its own review and patient check. See [Medical records](medical-records.md).

Workout imports include `WorkoutStatistics` totals when available. Walking speed records map to Health Connect speed samples. Apple workout GPX route geometry is written as a Health Connect exercise route when a workout references a route file and the route has at least two valid points.

Apple GPX route timestamps are not trusted for Health Connect writes because they can be duplicated or outside the workout interval. OpenVitals synthesizes strictly increasing route point times inside the workout start/end window, weighted by cumulative route distance, at the millisecond precision Health Connect stores route locations with; this keeps paused or stationary GPS segments (repeated identical coordinates) from collapsing onto the same timestamp, which would otherwise break route reads and re-import duplicate detection. Placeholder all-zero altitude values are omitted.

## Duplicate And Overlap Handling

The importer skips exact duplicates inside the same export and checks existing imported Health Connect records by deterministic `clientRecordId` before writing selected records.

Since 2.17.0 a single reading and a blood pressure reading take that id from what was measured: the type, the source, the start and end, the unit and the value. Before, the id also took in what Apple stamps on every save (its creation date, the source's version, the device and the metadata), so a vendor app that re-synced the same reading into Apple Health produced a new id for each copy, and neither check caught them. A blood pressure correlation and a standalone systolic and diastolic pair of the same reading now share one id. Water keeps the stamps, since two glasses logged for the same time are two glasses; sleep, nutrition and workouts are unchanged. Each record also carries the id an earlier release gave it, and the duplicate lookup asks for both, so re-importing an export imported before writes nothing again.

For additive metrics where double-counting is common, such as steps, active calories, and distance, overlapping records from multiple Apple Health sources are merged conservatively. Lower-priority samples that are already mostly covered by another source are skipped with an `overlap_cross_source` diagnostic. Workout distance and active calorie totals are not written when overlapping raw records already cover the same workout interval.

## Reports And Diagnostics

After an import finishes, Settings can download a text report. The report starts with a short summary, then includes selected categories, importer logs, per-category counts, per-type counts, grouped diagnostics, raw diagnostics, and worker logs. If the import fails before completion, the failure report includes the summary, worker logs, and the masked exception stack trace.

Workouts that refer to a route file the export does not hold are listed on the import card, by activity and date, so each route can be brought in with the route importer. The report only counts them by type.

The reports are meant to be shared, so they hold structure, not data: record types, units, reasons and counts, the import log without file locations or time ranges, a parse error's line and column without the text around it, and masked error text. They hold no record's time or value, no source's name and no file name. Grouped diagnostic counts (for example, how many records were skipped for a given reason) are always complete; the raw per-record diagnostic log underneath is capped at 1,000 entries per source so that re-importing an already-imported export cannot grow the report to an unbounded size.

## Local Smoke Test

Contributors can run the importer parser/converter on a desktop JVM without building or installing the whole app:

```bash
./gradlew app:testCiUnitTest \
  --tests tech.mmarca.openvitals.features.imports.applehealth.AppleHealthImportSmokeTest \
  -PappleHealthExport=/path/to/export.zip \
  --console=plain
```

The `appleHealthExport` value may point to `export.zip`, `export.xml`, or an unzipped Apple Health export directory. The smoke test parses XML, parses GPX route files when present, converts supported records, and prints counts including parsed records, unsupported entries, skipped records, failures, route-backed sessions, and GPX files.

## Data Ownership

Imported records are written to Health Connect. OpenVitals does not upload the export to an OpenVitals server and does not provide a bulk rollback after records are written.
