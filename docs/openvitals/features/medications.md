# Medications

> **Status:** Current implemented behavior, since 2.19.0.
> **Audience:** Users and contributors.
> **Implementation:** `features/medications`, `features/medications/reminders`, `domain/medication`, `data/local/medication`.
> **Navigation:** the Log grid's Medications tile, the Medications dashboard tile, a medication reminder, a medication in medical records. Its reminders are set in Settings, Reminders.
> **Related:** [Feature map](feature-map.md), [Reminders](reminders.md), [Medical records](medical-records.md), [Sync with another phone](device-sync.md), [Health report export](health-report-export.md), [Home screen widgets](home-widgets.md), [Import a medicine register](../how-to/import-medicine-register.md).

OpenVitals tracks the medications you take: what each is, when it is taken, a reminder at each dose, and a log of the doses taken and skipped. It gives no medical advice. It does not check a dose, an interaction or a side effect, and nothing is concluded from a medicine's name.

## Where The Data Lives

Medications, their schedules and the dose log are kept in OpenVitals' own database, not in Health Connect. Health Connect has no record for a schedule, refuses the record a dose log would be, and offers medical records only from Android 14, while a reminder has to work on every phone the app runs on. So the feature needs no Health Connect permission, and it works where Health Connect does not.

A medication given nutrients is the exception: since 2.21.0 each dose taken of it is written to Health Connect as a nutrition record. See [Nutrients](#nutrients).

Where the phone has medical records, a tracked medication is also written there as a record, so other apps that read medical records see it. See [The Medical Record](#the-medical-record).

## A Medication

The editor is one form. Since 2.22.2 it starts with what every medication needs and folds away what most do without:

- **Name.** As you type a name, names from medicine registers are offered. A tap takes the name, its active substance and its codes, and a strength when the register gives one plainly. **More medicine names**, under the names offered, opens the screen where a register is imported. See [Medicine Names](#medicine-names).
- **Strength** and **form** (tablet, capsule, liquid, drops, inhaler, injection, patch, and others).
- **The schedule**, see [Schedules](#schedules), and **Remind me of each dose**, this phone's switch for this medication's reminders. See [Reminders](#reminders).
- **More details**, folded until you open it, and open from the start when one of them is set: **a name of your own**, shown in place of the register's; the **colour**, one of nine, which tints the medication's icon; the **first day** and, when known, the **last day**, outside which no dose is due; and a **note**.
- **Count the supply**, optional: how many units are left at home. See [Supply](#supply).
- **Add nutrients**, optional: what one unit of a dose holds, as the label prints it, such as 25 µg of vitamin D in one tablet. See [Nutrients](#nutrients).

The supply and the nutrients are a button each until used. A save that is refused says why under each field and scrolls to the first thing wrong; typing in a field clears what was said of that field. Leaving with changes not saved asks first.

## Schedules

There are five kinds:

- every day;
- chosen days of the week;
- every few days;
- a cycle of days on and days off, such as 21 and 7;
- as needed, with no times.

A schedule with dose days has one or more times of day, each with its own amount. Times follow the phone's clock.

Tracking starts when a medication is added: a morning dose is not shown as missed on the afternoon you typed the medication in. Since 2.22.2 it is still shown that day, marked **Before you added it**, with Taken and Skip, so a dose you took that morning can be logged; up to 2.22.1 the day said "Nothing is due" and that dose could not be logged. Left alone, such a dose is neither reminded of nor counted as not logged. A change to the schedule applies from the minute it is saved and leaves the past as it was, so the doses that were due before the change are still the ones the old schedule asked for.

## The Day

Since 2.22.2 the medications screen is built around logging. It always opens on today, wherever it is opened from, a reminder included; week, month and year are a tap away. Adding a medication and **Export the list as a PDF** are in the app bar.

- **The day's line**, at the top, says what was taken, skipped and not logged, and when the next dose is.
- **A Reminders row** says whether reminders are on, or what keeps them from showing, and opens Settings, Reminders.
- **The day's doses** sit in one card, grouped by time. Each dose has a round check, and one tap on it marks the dose taken. A taken dose's check is filled and a skipped one's crossed; a tap on either opens the dose's menu, as the ⋮ beside every dose does. The menu offers **Other time or amount** and **Skip** for an open dose, **Change time or amount** and **Undo** for a taken one, **Other time or amount** and **Undo** for a skipped one, and **Open medication**.
- **Log all as taken** sits beside a time with more than one open dose.
- **Other time or amount** logs a dose as taken at another time or with another amount, and **Change time or amount** corrects one already taken. A time still ahead is not accepted. Only a time is asked for, and the day is worked out: last night's dose taken after midnight keeps its day.
- **Taken** on today's dose records the moment of the tap. On an earlier day's dose, or on one marked Before you added it, it records the time the dose was due, so a supply counted since does not lose it.
- **A medication taken as needed** has **Log a dose**, as many times as it is taken, and **Other time or amount**. Its doses of the day are listed under it, by the time they were taken, each with the same check and menu. On an earlier day, Log a dose asks for the time. Since 2.23.0 it shows the day beside the time and lets you change it, from the medication's first day to today or its last day.
- **Log another dose** (since 2.22.3), at the end of the Doses card, logs a dose of a medication on a schedule that the schedule did not ask for: on a day it has none, or one more on a day it has. With more than one such medication it asks which, then always asks the time and the amount. Since 2.23.0 it also shows the day, the one on screen or today on a medication's page, and lets you change it, back to the medication's first day; the Doses screen then moves to that day. The dose shows under **Also logged**, counts as taken and against the supply, and changes no reminder.
- **Also logged** holds a dose of a scheduled medication logged for a time its schedule does not have, such as one from **Log another dose**.
- **Your medications** lists each one with how it is taken, its next dose, and what is left, in red when it runs low, then **Add medication**. Archived medications fold under one line.
- Earlier days are reached with the date controls, to fix a log.

A dose that came due with nothing said of it reads **Not logged**. Nothing stores a miss: a dose is not logged until it is.

## Week, Month And Year

The longer periods show counts: doses taken, skipped and not logged, in total, by medication and by day, and as stacked bars (one a day, or one a month for a year). They are counts. No share of doses taken is worked out and there is no score.

## Reminders

Reminders are off until you turn them on, and turning them on asks for the notification permission first. Since 2.22.2 they are set in Settings, Reminders, with every other reminder; before, on the medications screen. The medications screen and a medication's page have a Reminders row that says whether they are on and opens that screen. There is one notification per time of day, with Taken, Skip and In 10 minutes, and a follow-up after 30 minutes when that is on. [Reminders](reminders.md#medication-reminders) has the full behaviour, including what Android can do to a reminder.

Since 2.22.2 each medication with doses due can be left out of the reminders with **Remind me of each dose**, in its editor or in Settings, Reminders. A medication left out is neither announced nor counted as late, and the others are reminded of as before. The switch belongs to this phone, like every reminder switch, and a [backup](backup.md) carries it.

Reminders use Android's inexact alarms, so one can arrive some minutes late, most of all while the phone saves battery. The medications screen says so in a notice the first time it opens, which stays until you dismiss it. Do Not Disturb silences reminders; Settings, Reminders links to the system page where their channel can be let through it.

## A Medication's Page

Since 2.22.2 a medication's page leads with how it is taken. From the top:

- **Schedule**: each time with its amount, or the amount of a dose taken as needed, the next dose, and a Reminders row that says whether this phone reminds of it and opens Settings, Reminders. A medication taken as needed has **Log a dose** and **Other time or amount** here; since 2.22.3 one on a schedule has **Log another dose**, for a dose today that its schedule did not ask for.
- **Supply**, when you count it: what is left, until when, the number at which it runs low, and **Add a refill**. See [Supply](#supply).
- **Last 7 days**: the medication's doses, today first, each with the check and the menu of the day's screen, so a dose is logged or put right from its page.
- **Last 30 days**, as counts.
- What the medication is, and its nutrients and its medical record when it has them.

**Edit** and **Delete** are in the app bar. **Archive**, for a medication no longer taken, asks first and keeps its history; **Take up again** brings it back. **Delete** removes the medication and its doses. What its doses added to Nutrition stays there.

A medication with nutrients lists them, a line each in the unit its label uses, and asks for permission to write nutrition when OpenVitals does not have it.

## Nutrients

Since 2.21.0 a vitamin or mineral taken as a medication counts in [Nutrition](nutrition.md) ([#445](https://github.com/Hale-MTU/OpenVitals/issues/445)). In the editor, **Add nutrients** opens a card that uses the same picker as a food or a drink: a nutrient, then its amount in one unit of a dose, in the unit the label prints (µg for vitamin D, mg for magnesium). An amount has to be a number above zero.

Vitamin D can also be typed in IU, as many labels print it. It is kept as its weight: 40 IU is 1 µg, so 1,000 IU is kept as 25 µg. Vitamins A and E have no IU choice, because their IU weighs differently by form (retinol or beta-carotene, natural or synthetic vitamin E).

- **A dose marked as taken**, on the medications screen or with the reminder's Taken button, writes one Health Connect nutrition record: the nutrients of one unit times the units taken, at the time it was taken, under the medication's name. It counts on the Nutrition screen, in the [health report](health-report-export.md) and in other apps that read nutrition, as a logged food does, so there is no need to log the nutrients there too.
- **Changing a dose's time or amount** rewrites its record. **Undoing a dose or skipping it** deletes it. The record never shows as a drink.
- **Changing a medication's nutrients** applies to the doses taken from then on. A dose taken before keeps what it wrote, as a logged food keeps its portion.
- **Deleting a medication** leaves the records its doses wrote: they are nutrition you took. Each can still be deleted from the Nutrition screen, like a logged food.
- **No permission, no record.** Without permission to write nutrition the dose is logged and nothing is written; the medication's page offers to grant it. A medication with no nutrients asks Health Connect for nothing.
- **In medical records**, the medication's record holds the nutrients too, as its ingredients. See [The Medical Record](#the-medical-record).
- **Another phone.** A dose synced from another phone writes nothing: the record that phone wrote comes over with its Health Connect records when Nutrition is chosen in the sync. Undoing a dose on one phone does not delete the copy on the other, as with any synced record.

A medication or a prescription typed in [medical records](medical-records.md#adding-a-record-by-hand) has the same card, and **Track this medication** brings its nutrients here.

## Supply

Since 2.22.0 OpenVitals can count how much of a medication is left, so a new box is bought in time ([#430](https://github.com/Hale-MTU/OpenVitals/issues/430)). In the editor, **Count the supply** opens the **Supply** card: type how many units you have at home, counted as a dose is (tablets, capsules, puffs), and the number at which they are running low. Leave it blank to keep no count.

- **Each dose marked as taken comes off**, by its amount, wherever it was marked: on the screen, on the reminder, or on another phone. Undoing a dose puts its units back. Skipping one takes nothing.
- **The reminder says what is left**, such as "18 left", and from the number you chose down, "3 left, time to buy more". The list of medications and the medication's page say the same. There is no separate notification, so a medication taken as needed, which has no reminder, says it on the screens alone.
- **Enough until**, on the medication's page, is the day of the last dose that what is left covers. It is left out for a medication taken as needed, when the next dose is not covered, and when a year or the course itself ends first.
- **Add a refill**, on the same page, adds the units of a new box. To correct the number, edit the medication: a number typed there is a new count from that moment.
- **A dose logged late** counts by the time it was taken: one from before you counted the units does not come off.

## The Medical Record

Where Health Connect offers medical records, a tracked medication is kept there as a FHIR MedicationStatement in the source "Entered in OpenVitals". The record is tied to the medication, so an edit, an archive and a return update that one record, and deleting the medication deletes it.

- The record says the name, the status (intended, active, completed, stopped), the first and last day, the note, the schedule in words, the times of day, the days of the week, and "as needed".
- A dose is written as an amount only for tablets, capsules and suppositories with a plain strength: the units taken times what one holds.
- A cycle of days on and off is written in words alone: the record format cannot say days on and days off.
- Since 2.21.0, nutrients are written as the medication's ingredients, each with its amount in one unit, in a record of their own that the medication's record points at. Deleting the medication deletes both.
- The schedule's history, the supply, the reminders and the dose log stay in OpenVitals.

The medication's page shows where this stands: in medical records, missing the write permission (with a way to grant it), waiting until medical records know the owner's name, or failed (with a way to try again). The tracker never waits on the record and never fails with it.

A medication or a prescription in [medical records](medical-records.md) offers **Track this medication**, which opens the editor filled from the record. A record typed in OpenVitals then becomes the medication's own record. A record from another source is never changed; the medication points at it. A tracked record shows **Open in Medications**.

## Medicine Names

The names offered while typing come from public registers of authorised medicines, searched as one list. There is no register to pick. The phone's country only orders the results: its medicines, and those authorised for the whole EU, come before other countries'.

| Register | Covers | Gives |
| --- | --- | --- |
| European Medicines Agency, Article 57 database | 27 countries and the EU-wide authorisations | name, active substance, route |
| France, Base de données publique des médicaments | France | name with strength, form, substances, route, ATC for about half, CIS code |
| Finland, Fimea, Lääkevalmisteiden perusrekisteri | Finland | name, strength, form, substances, ATC, authorisation number |
| Sweden, Läkemedelsverket, Läkemedelsfakta | Sweden | name, strength, form, substances, ATC, NPL id |
| Estonia, Ravimiamet, Ravimiregister | Estonia | name, strength, form, substances, route, ATC, register id |

The lists ship inside the app, which has no network access, so they are as new as the release that carries them. Under the names offered, the editor says which registers they came from and the day each one's data is of. The app's [third-party notices](https://github.com/Hale-MTU/OpenVitals/blob/main/THIRD_PARTY_NOTICES.md) record each licence.

Spain's register cannot be carried by the app: its agency allows a copy for your own use only. Since 2.22.2 it is imported in Settings, Import & export, Medicine names, which the editor's **More medicine names** also opens; up to 2.22.1 it sat at the bottom of the medications screen. [Import a medicine register](../how-to/import-medicine-register.md) explains how to download it and import it.

A name is a convenience for typing. Any name can be typed, with or without a register.

## Dashboard, Log And Widget

- **Dashboard tile.** Shown once a medication is in use. Small, it is one figure: the doses not logged today, else the time of the next dose, with "Tomorrow" beside it when that dose is tomorrow's, else how many were taken. Since 2.22.2, tall or wide it also lists today's doses by time with the medication and how each stands, from the first one still open, and large it lists the whole day, as many as fit at your font size. The dashboard is inside the app, so the tile names the medications. A tap opens the day; nothing is logged from the tile.
- **Log grid.** A Medications tile opens the screen.
- **Settings.** Since 2.22.2 Medications has no row in Settings. Its reminders are in Settings, Reminders, and the medicine names in Settings, Import & export.
- **Home screen widget.** Today's doses by time of day and the next one. It shows no medication names and logs nothing; see [Home screen widgets](home-widgets.md#medications-widget).

## Report And List

The [health report](health-report-export.md) has a Medications option once a medication is tracked: the medications taken in the report's range, how each is taken, and the doses of the range as counts. **Export the list as a PDF**, in the medications screen's app bar, opens the report builder with that option alone, which makes a PDF titled Medications.

## Sync With Another Phone

The sync wizard has a Medications category. A medication travels whole with its schedule history and, since 2.21.0, its nutrients and, since 2.22.0, its supply, a deleted one as a mark, and the dose log for the dates chosen; the later edit wins for each medication and each dose. Reminder switches stay on each phone. If doses taken since the units were counted are left out of a sync, the other phone shows more units than there are. See [Sync with another phone](device-sync.md#medications).

Since 2.20.0 a [backup](backup.md) holds the medications, their schedules and the dose log too, and a restore merges them by the same rules.

## Privacy

- Nothing is sent anywhere: the app has no network access. Medications leave the phone only with phone-to-phone sync, in a [backup](backup.md) you save, or in a health report you export.
- Medication data is not offered to other apps through [Share with other apps](data-sharing.md). The record in medical records is Health Connect's, under its own permissions, and so are the nutrition records a medication's doses write: an app allowed to read nutrition in Health Connect sees them, with the medication's name.
- A reminder shows a neutral text on the lock screen and names the medication only on an unlocked phone.
- The home screen widget shows no names.
- Logs and reports that leave the app hold counts, never a medication's name.

## Not Built

- Interaction warnings, side-effect, pregnancy and lactation notes, and label scan: they need licensed drug knowledge.
- Exact alarms. The permission they need is one the app does not take.
- A prompt when the time zone changes: dose times follow the phone's clock.
- Import of medications from an Apple Health export.
- The cycle feature's contraceptive pill is separate and unchanged.
