# CSV Import

> **Status:** Current implemented behavior.
> **Audience:** Users and contributors.
> **Implementation:** `features/imports/csv`, `features/settings`.
> **Navigation:** `Screen.SettingsDataImport`, then `Screen.SettingsCsvImport`.
> **Related:** [Feature map](feature-map.md), [Settings and preferences](settings-and-preferences.md), [Body metrics](body-metrics.md), [Nutrition](nutrition.md), [Apple Health import](apple-health-import.md).

CSV import brings body measurements, vitals, blood pressure, steps, sleep, nutrition and workouts from a plain CSV file into Health Connect. It is meant for exports that have no importer of their own, such as a smart scale's weight and body-composition history, a blood pressure monitor's log, a temperature log, a glucose export, a pedometer's step history, a sleep app's history such as Sleep Cycle's export, a spreadsheet of meals copied from nutrition labels, or a workout history rebuilt by hand from other apps' exports.

There are two presets, recognised by their header: the drip cycle tracker's export, see [drip Export](#drip-export), and OpenVitals' own workout export, see [OpenVitals Workout Export](#openvitals-workout-export). Every other file is read through the column mapping: the user says what each column means, which is why a file OpenVitals has never seen still imports.

Since 2.22.0 a list of foods can go into the saved foods of the Log food screen instead, see [Saved Foods](#saved-foods).

## Import Flow

CSV import lives in Settings, Import & export, CSV importer, and opens its own five-step screen.

1. **Choose a file.** The file picker accepts CSV and plain-text documents. Only the head of the file is read at this point, so a large export opens immediately and nothing is written yet.
2. **Map the columns.** **Import into**, since 2.22.0, says where the rows go: Health Connect, or [the saved foods](#saved-foods). OpenVitals shows the detected column separator, a "first row contains column names" switch, a short preview table, the date and time settings, and one row per column. Each column is set to not imported, date and time, an optional end date and time, a supported measurement, a nutrient, or a food name. A measurement or nutrient column also picks what its numbers are.
3. **Confirm.** The confirm step shows the date range the file covers and the value range each measurement and nutrient will actually be written with, so a mis-mapped column, such as one read in the wrong unit, is visible before anything lands. Missing Health Connect write permissions are requested here.
4. **Import.** Progress shows the current row with running counts of the records written and the rows rejected. The import can be cancelled; what was already written is kept.
5. **Read the result.** The result step keeps three tallies apart, because they do not add up to each other: the rows of the file (read, imported, rejected, nothing to import, which do add up to the rows read), the Health Connect records (written, and how many of those replaced an earlier import), and, for a drip export, the cycle journal days. A row can produce several records or none. Rejections are grouped by reason below the tallies, and the full report can be copied or saved. A row dated later than now is rejected as "The time is later than now; check the date format", since Health Connect refuses a record in the future; usually the day and month were read the wrong way round. A record Health Connect refuses for any other reason is listed as "Health Connect refused the record", and the rest of the row still imports.

## Supported Measurements

Body composition:

- Weight.
- Body fat.
- Lean body mass.
- Bone mass.
- Body water.
- Height.
- Basal metabolic rate.

Heart and vitals:

- Heart rate.
- Resting heart rate.
- Heart rate variability (RMSSD).
- Blood oxygen (SpO2).
- Respiratory rate.
- Body temperature.
- Basal body temperature.
- Blood glucose.
- VO2 max.

Activity:

- Steps.

Blood pressure, from a systolic and a diastolic column, with optional body position and cuff location columns. See [Blood Pressure](#blood-pressure) below.

Sleep, one night per row, from its own group of columns. See [Sleep](#sleep) below.

Nutrition: every nutrient Health Connect stores, listed under the same sections as the nutrition screen. See [Nutrition](#nutrition) below.

Workouts, through the preset for the app's own workout export, one workout a row. See [OpenVitals Workout Export](#openvitals-workout-export) below.

Most supported measurements are a single value at a single instant, because that is the shape the column mapping expresses: one row, one timestamp, one number per column. Steps is the one interval metric: each row spans from its date and time to the optional "End date and time" column. When there is no end - the column is unmapped, the cell is blank, or the row is truncated before it - the row counts as one minute. An end that cannot be read, or that is not after the start, rejects only that row's steps; the instant measurements beside it still import.

## What Is Not Supported

- **Interval records beyond steps, nutrition and sleep are not mapped.** Steps and nutrition are carried by the single optional "End date and time" column, and sleep by its own columns, see [Sleep](#sleep). Workouts come in through the [workout export preset](#openvitals-workout-export), not through the mapping.
- **A sleep app's other figures are not mapped.** A quality score, snoring, room noise, alertness or the weather have no field in Health Connect.
- **Meal type is not mapped.** An imported food has no breakfast, lunch, dinner or snack label.

## OpenVitals Workout Export

The activity detail screen exports a workout as a CSV with one header row and one data row: English snake_case headers, SI units, ISO-8601 times. Since 2.15.2 the CSV importer recognises that header and reads each row as a workout, so a file the app wrote imports back with the type it had, and a history rebuilt by hand from other apps' exports, with the same headers and as many rows as there were workouts, imports the same way. This is the route for someone who lost their old phone and has only CSVs left.

The header is recognised when it has `activity_type`, `start_time`, and `end_time` or `duration_seconds`; case and order do not matter and extra columns are allowed. The mapping step is replaced by a summary of the columns that will be imported and the ones that will not, plus the date and time settings, because a hand-made file often carries local times with no offset. A time that carries its own offset or ends in `Z` wins, as elsewhere.

What each column becomes:

- **`activity_type`.** The export's own names (`running`, `biking_stationary`, `strength_training`, ...) first; otherwise the words the route importer understands, with `_` read as a space, so `Outdoor Run` and `functional_strength_training` land on the right type. A type that names nothing is stored as an "other" workout and counted under "Activity type not recognised", so the row is accounted for; a blank cell does the same. Correct the cell and import again to replace it.
- **`start_time`.** Required; a row without a readable start is rejected.
- **`end_time`, `duration_seconds`.** The end column when it holds something, else the start plus the duration. A row with neither is rejected, as is one whose end is not after its start or whose span is over seven days.
- **`title`, `notes`.** Trimmed; a blank is left out.
- **`distance_meters`, `elevation_gained_meters`, `steps`, `total_calories_kcal`, `active_calories_kcal`, `floors_climbed`, `wheelchair_pushes`.** Each becomes the record OpenVitals writes beside a session, over the session's span. A blank or a zero is a gap; a value that is not a number, is negative or is past what an activity can hold costs that total only. A distance or an elevation on a type that cannot carry one (a yoga session) is dropped with "Not kept for this activity type". Active calories above the total are dropped and the total kept, since Health Connect refuses the pair.
- **`average_heart_rate_bpm`.** Health Connect has no average on a session, so the figure becomes a flat two-sample heart-rate series, one sample at the start and one a second before the end, both at the average. An average outside 1 to 255 is rejected.
- **`max_heart_rate_bpm`, `average_speed_meters_per_second`, `average_power_watts`, `average_steps_cadence_spm`, `average_cycling_cadence_rpm`, `source`.** Not imported: a session has no field for them, and a series cannot honestly be invented from an average. The options and confirm steps name them.

Imported workouts are OpenVitals' own: they appear in the activity list and detail screen, can be edited and deleted there, and are stored as recorded by an unknown device, like a route or FIT file picked by hand. An edit in the activity form keeps the floors, pushes and the heart-rate series it has no field for.

A workout is identified by its start instant, deliberately not by its values: a re-import of the same file replaces every workout and reports them as having replaced an earlier import; a corrected distance, title or type replaces the earlier record. Two workouts starting at the same instant collapse into one, and a row deleted from the file leaves its workout in place until it is deleted in the app.

The confirm step asks for the session write permission and, for each total column in the file, that total's write permission. Workouts are written through the same path as the route and FIT bulk import, in batches. The result's "Workouts" tally counts sessions, one per row, not the totals and the series beside them.

## Blood Pressure

Since 2.15.2, a blood pressure reading is one Health Connect record made from several columns, so its columns are mapped under their own "Blood pressure" section of the column menu rather than as measurements:

- **Systolic** and **Diastolic**, in mmHg. Both are needed: a mapping with only one of them, or with a body position or cuff location column but no pressures, cannot continue.
- **Body position** and **Cuff location**, optional, written as words.

A word is matched against the labels the app itself shows for the options, in the app's language and then in English, ignoring case, spacing and punctuation: "Sitting", "sitting", "SITTING" and, in Finnish, "Istuen" all read as sitting; "Left arm", "left_arm" and "LEFT ARM" as the left upper arm. The body positions are sitting, standing, lying down and reclining; the cuff locations are the left and right arm and the left and right wrist. A column mapped to one of them lists the words it accepts, and names any value in the sampled rows that matches none.

A blood pressure section on the mapping step chooses a default body position and cuff location, both "Not specified" until set. A reading takes the default when the file has no such column, or when its cell is blank or holds a word that matches nothing, such as "seated" or a number. The position or location never costs the reading. The defaults are remembered for the next import.

A row whose systolic and diastolic cells are both blank has no reading, which is not an error. A reading is rejected when only one of them is filled, when one is not a number, when either is outside what Health Connect accepts (systolic 20 to 200 mmHg, diastolic 10 to 180 mmHg), or when the systolic is not above the diastolic, which usually means the two columns are swapped. A rejected reading counts as one rejection, under its first fault in column order, and costs nothing else in the row: a weight in the same row still imports. A reading is identified by its instant, like any measurement, so re-importing replaces it.

## Sleep

Since 2.17.0, a sleep app's history imports through the column mapping, one night per row. Health Connect keeps a sleep session's span, its stages and its notes, so those are what a row brings over. The column menu has a "Sleep" section, like blood pressure:

- **Woke up**, a date and time.
- **Time in bed**, a duration.
- **Time to fall asleep**, a duration.
- **Time asleep**, a duration.
- **Sleep notes**, text.

A row's sleep columns make one sleep session, from the row's date and time to Woke up, or for Time in bed when Woke up is blank or unmapped. A mapping with a sleep column needs one of the two.

The durations become stages, so the sleep screen counts time in bed, asleep and awake as the file does: awake in bed while falling asleep, asleep for the time asleep, and awake in bed for what is left of the session, placed at the end since the file does not say when it fell. Without either duration the session is written unstaged.

Durations read in minutes by default, or in seconds or hours; a header naming its unit, such as `(seconds)`, `(min)` or `(h)`, picks it. A cell such as 7:32 always reads as hours and minutes, whatever the unit.

A wake time that will not read, is not after bedtime or is more than a day later costs that night only, as does a row with notes or durations but no end. A bad duration costs only its stages, and a zero is a gap. A night is identified by its start, so a re-import replaces it instead of adding a second.

The confirm step shows the range of time in bed and time asleep the file will be written with. The report names each sleep column's part and unit, never a note or a time.

## drip Export

The cycle tracker [drip](https://gitlab.com/bloodyhealth/drip) exports its history as a CSV with one row per day and dotted column names such as `bleeding.value` and `temperature.time`. OpenVitals recognises that header when the file is picked and skips the column mapping: the mapping step becomes a set of switches for what to bring over, and the confirm step shows how many of the first rows hold something to import and the dates they span. Days are read in the phone's time zone, since drip stores local days, and each day's records are placed at noon, the same instant the cycle day log gives a past day.

What each switch imports:

- **Bleeding.** drip's light, medium and heavy become a menstruation flow record of the same level. drip's spotting, and any bleeding marked in drip as not menstrual, become an intermenstrual bleeding record.
- **Basal body temperature.** The morning temperature at its recorded clock time, or noon when drip has none. A temperature excluded in drip was judged unreliable there and is left out.
- **Cervical mucus.** drip's texture names the appearance (creamy, egg white); when the texture says nothing, the feeling stands in (dry, wet as watery, slippery as egg white). The feeling also fills the journal's cervical sensation. An observation excluded in drip is skipped.
- **Sexual activity.** A day with partner or solo sex. Protected when drip lists a contraceptive, unprotected when it says none, unknown otherwise.
- **Journal.** drip's pain and mood switches become symptoms (migraine counts as a headache, ovulation pain as pelvic pain outside the period; sad, stressed and angry as mood changes; anxious and fatigue as themselves). The mood switches also set the journal's mood level, 4 for a good day, 2 for a hard one, 3 for both, and energetic or fatigue set the energy level the same way. The cervix comes over as felt, opening, firmness and position, unless excluded in drip; desire's low, medium and high become 2, 3 and 4 on the journal's scale. Every note, drip's day note and the notes on temperature, sex, pain and mood, goes into the day's notes.

The journal needs no Health Connect permission: it is written to this phone's cycle journal as the rows are read, laid over whatever the day already holds. Symptoms are added, levels, the sensation and the cervix are filled only where drip has them, note lines already present are not repeated, and a day drip would not change keeps its edit time.

Every row of the export is accounted for in the result and the report: a row is imported (it produced a record or a journal entry), rejected (it produced only a diagnostic), or has nothing to import, and the three add up to the rows read. Records written counts Health Connect records, of which a day can make up to four, so it is not a row count, and the records that replaced an earlier import are a part of it, not an addition. Journal days counts the rows that carried a journal entry, and says how many of them changed on this phone; on a second run of the same file that is none. A temperature, mucus or cervix observation marked excluded in drip is left out on purpose and listed under rejections as "Excluded in the source app", with the values it held. A row that produced nothing at all, such as a day cleared in drip or a mucus observation of "nothing", is counted under "Nothing to import".

Re-importing a drip export replaces its records like any other CSV, since a day's record of each kind resolves to the same identifier. A day that changes kind between exports, from flow to spotting, leaves the earlier record in place.

## Nutrition

Nutrients are mapped one column each, like measurements, but they do not become one record each. Every nutrient column of a row folds into one food entry in Health Connect: one meal, or one day's totals, depending on what a row of the spreadsheet holds. A "Food name" column is optional and names the entry; without one, the nutrition screen shows the entry under its meal type.

The column menu lists every nutrient Health Connect stores, under the nutrition screen's own sections: energy, protein, carbohydrates and fat; dietary fibre and sugar; energy from fat and the fats, including cholesterol; the vitamins; the minerals; and caffeine.

Each nutrient is read in the unit a nutrition label prints for it by default - kcal for energy, g for the macros, mg for vitamin C or sodium, µg for vitamin D or B12 - the same units the food entry form uses. A column can also be read in kilojoules, or in any of grams, milligrams and micrograms, and a header such as `Sodium (mg)`, `Energy (kJ)` or `Vitamin D (mcg)` pre-selects its unit. Health Connect stores kilocalories and grams either way.

A food spans from the row's date and time to the "End date and time" column, or one minute without one, like steps. An end that cannot be read, or is not after the start, rejects that row's food only; measurements in the same row still import.

A blank nutrient cell is a gap, and so is a zero: a label's "0 g" adds nothing, and a row whose amounts are all blank or zero writes no food. A cell that is not a number, or is negative, costs that nutrient only. Amounts above a plausible ceiling are rejected rather than stored: 10,000 kcal or 10,000 g for energy and the macros, and 100 g of any vitamin or mineral, which is Health Connect's own limit for one record.

Imported foods appear on the nutrition screen and its charts like any other entry. They can be deleted there but not edited, like a logged food from the catalog: correct the spreadsheet and import it again instead. They never appear among the drinks on the hydration screen, even when one carries caffeine.

## Saved Foods

Since 2.22.0, with **Import into** set to saved foods, a row is a food for [the food catalog](food-logging.md#the-food-catalog), not something eaten ([#458](https://github.com/Hale-MTU/OpenVitals/issues/458)). It needs no date, asks for no Health Connect permission and writes nothing to Health Connect. This is the way to bring a food list over from another app.

- **The columns** can be a food name, a food amount and the nutrients, or not imported. The name and at least one nutrient column are required.
- **The amount** is what the row's nutrients are for. The column is read in grams or ounces, as a header such as `Serving (oz)` says. A cell can state its own unit, which wins: g, kg, oz, lb, or ml, where a millilitre counts as a gram because the catalog holds grams only.
- **A serving that is not a weight** ("1 cup", "1 cup (240 g)", "1/2") rejects the row. A wrong amount would scale every portion logged from the food.
- **A row without an amount**, or a file without an amount column, takes the **Default amount** set on the mapping step. It starts at 100 g, for values per 100 g.
- **Nutrients** are read as for a meal: blank and zero cells are gaps, and a bad cell costs that nutrient only. A row with none above zero, such as water, has nothing to import.
- **A food** weighs from 1 g to 10 kg. It has no category; set one by editing the food.

The confirm step shows the range of the amounts and of each nutrient. The result counts foods instead of Health Connect records.

A food is identified by its name, whatever its capitals, so importing a corrected file again updates the same foods and keeps the category each was given. Foods that share a name but differ are told apart by their order in the file; a row repeated word for word is one food. A food deleted from the catalog comes back when its file is imported again. One you typed by hand is never matched by its name, so importing a food you already made adds a second.

## Units Come From The File

The unit chosen for a column describes the file, not the app's display unit system. A file in pounds imports correctly while the app displays kilograms, and neither setting affects the other. Values are converted once, on import, and stored in the units Health Connect uses.

Accepted units per measurement include kilograms, pounds, stones, and grams for masses; centimetres, metres, inches, and feet for height; kilocalories and kilojoules per day for basal metabolic rate; Celsius and Fahrenheit for temperatures; millimoles per litre and milligrams per decilitre for glucose; milliseconds and seconds for HRV; and percent or a 0–1 fraction where a share is meaningful.

Nutrients take kilocalories or kilojoules for energy and grams, milligrams or micrograms for the rest.

When a header names its unit in parentheses, such as `Weight (kg)`, `value (°C)` or `Sodium (mg)`, that unit is pre-selected. It stays an editable default.

Body fat has an extra option for scales that export a fat *mass* instead of a percentage. Health Connect stores body fat as a percentage, so the column can be read as a mass and turned into a percentage using the weight measured in the same row. A row without a usable weight loses only that one value; the rest of the row still imports.

## Dates, Times, And Time Zones

The timestamp format is detected from the data rather than from the header text. ISO 8601, year-first, day-first, month-first, seconds since 1970, and milliseconds since 1970 are recognized, and a custom pattern is available for anything else.

When day-first and month-first both fit every sampled row, OpenVitals does not guess. It says the dates are ambiguous and asks which one the file uses. A live example line shows how the first row reads under the current choice.

Most CSV files carry a local time with no offset, so the time zone is chosen explicitly:

- This phone's time zone, resolved against each row's own date so a past summer reading keeps that summer's offset.
- UTC.
- A fixed offset, for a file exported from a device that stayed in one offset.

If a timestamp carries its own offset or ends in `Z`, the file wins and the time zone choice is disabled.

Numbers are read tolerantly. Comma decimals, thousands separators, and a trailing unit in the cell are all handled.

## Column Mapping

Every column starts as not imported, so a column is only ever included on purpose.

The first column whose sampled values all parse as a date is pre-selected as the timestamp column. Measurements are never guessed from header text; the date guess is safe only because it is checked against the data.

The step will not continue until the mapping is valid. It reports a missing or duplicated timestamp column, a duplicated end date and time column, a duplicated food-name column, for saved foods a missing food name, nutrient or valid default amount, no measurement, nutrient, blood pressure or sleep columns at all, a sleep column without a Woke up or a Time in bed column, two columns mapped to the same measurement, nutrient or part of a blood pressure reading, a blood pressure column without both a systolic and a diastolic one, a body-fat mass column with no weight column to derive from, and a date format that matches none of the sampled rows.

## What Gets Rejected

- A bad timestamp, or a row with fewer columns than the mapping needs, costs the whole row. The end date and time, food name, body position and cuff location columns are not counted, so a row that stops before an empty trailing cell of theirs still imports.
- A bad value costs only that measurement, nutrient or blood pressure reading, so one unreadable body-fat cell does not throw away a good weight in the same row, and one unreadable sodium cell does not throw away the rest of the food.
- A blank cell is a gap in the data, not an error. Scales routinely skip measurements.
- Values outside a plausible human range are rejected rather than stored. This is the guard against a mis-mapped column.

## Re-Importing And Duplicates

An imported record is identified by its measurement type and its instant, deliberately not by its value. A steps row uses its start instant, like every other metric, so a re-import with a corrected end replaces the record. Health Connect replaces a record when an incoming one carries the same identifier, so:

- Re-importing an unchanged file changes nothing and reports those records as having replaced an earlier import. That count needs Health Connect to be readable for the record's type; when it is not, for a missing read permission say, the records are written all the same and reported as not checked first, and the replaced count is a lower bound.
- Re-importing a file with a corrected value replaces the old record instead of leaving two measurements at the same instant.
- Re-exporting the same history with reordered columns, or in different units, resolves to the same records.

The trade-off is that two genuinely different measurements at the identical instant collapse into one.

Foods are the exception, because two foods eaten at the same time are both real. A food is identified by its start and by its place among the file's foods at that same start: the first food at 12:30 keeps the plain identifier, the second gets its own. The same file numbers them the same way on every run, so a re-import still replaces rather than adds, and a corrected amount, a renamed food, or a reordered row at the same time ends up as the file says. The one thing a re-import cannot undo is a food deleted from the file: the entry from the earlier import stays until it is deleted in the app.

CSV-imported records use their own identifier namespace, so they can never collide with Apple Health import records.

Since 2.19.0 the records are saved in OpenVitals' local copy of Health Connect and handed to Health Connect from there, as fast as it takes them, during the import and after it. A Health Connect rate limit therefore never pauses or stops the import: a million-row heart rate export finishes at the speed the file can be read, and what Health Connect has not taken yet waits in the copy, shown under Local copy in Settings, Health Connect. See [The Local Copy](../app/health-connect.md#the-local-copy).

## Reports

The result step can copy the report or save it as a text file. The report contains the outcome, the totals, the parsing settings actually used, the column mapping by column index including the unit each column was given, rejection counts by reason, and a per-row rejection log: the row, the column, the reason, and for a cell that could not be read its shape (`99/99/9999`), never its text. The per-row log is capped so that re-importing a large file cannot make the report unbounded; the grouped counts above it stay complete.

Like the Apple Health import report, this report is meant to be shared and holds structure, not data: no file name, no header names and no values. Error text is masked.

## Running Alongside Other Work

A CSV import runs inside the app rather than as a foreground service, so it can run while an activity is being recorded. The file is streamed row by row and is never held in memory whole.

## Privacy

Imported records are written to Health Connect on the device. Nothing is uploaded, and OpenVitals provides no bulk rollback after records are written.
