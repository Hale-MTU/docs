# Sync With Another Phone

> **Status:** Current implemented behavior.
> **Audience:** Users and contributors.
> **Implementation:** `features/devicesync`, `features/settings`.
> **Navigation:** `Screen.SettingsDeviceSync`; settings section `DEVICE_SYNC`.
> **Related:** [Feature map](feature-map.md), [Backup](backup.md), [Settings and preferences](settings-and-preferences.md), [Permissions](../app/permissions.md), [Privacy](../app/privacy.md).

Sync with another phone copies Health Connect records, medical records among them, and what OpenVitals keeps itself, such as medications, the cycle journal, drinks and foods, directly between two nearby Android phones over Bluetooth. If you choose, it also copies files: kept medical documents, offline maps and elevation tiles. There is no account, no server, and no network step.

It is reached from Settings, Sync with another phone, which opens its own wizard.

Since 2.20.0 the same data can also go into a [backup](backup.md): one password-encrypted file, saved where you choose and restored from there, for when the second phone is not at hand.

## The Wizard

1. **Choose a role.** One phone makes itself discoverable and becomes the host. The other looks for a phone and becomes the guest.
2. **Pair.** The host makes itself discoverable and waits. The guest scans and picks the host from the list of nearby phones. Already-paired phones appear in the list before the scan finishes.
3. **Choose how far back.** The last 30 days, the last 6 months, the last year, or everything. The last year is the default.
4. **Choose what to sync.** The picker lists data categories such as activity, workouts, heart, sleep, body measurements, vitals, nutrition, hydration, mindfulness, cycle tracking, and medical records. A category appears only when this phone can both read and write at least one of its record types, and everything supported is selected by default. Medications need no permission and are always offered; Files is off unless chosen. Medical records ignore the range, and the picker says so. Below the categories, **Overwrite existing records**, off by default, makes this phone write the other phone's records even when it already has them; see [Overwrite Existing Records](#overwrite-existing-records). Cycle tracking also carries the day-log journal, the excluded cycles, the contexts and age band, the pill scheme, and the taken days: a day edited on both phones keeps the later edit, taken days merge, and reminder settings stay on their phone.
5. **Compare the codes.** Once both users have pressed Start, both phones show a six-digit code. Each user says whether they match. Nothing is exchanged before both did, and "They do not match" ends the session with nothing sent. The first phone to press Start waits up to ten minutes for the other user.
6. **Sync.** Progress shows the current phase and live sent, received, and written counts.
7. **Read the report.** The report shows how many records were merged, how many were already present, and a per-record-type breakdown of what arrived. It can be copied or shared as text. A failed sync gets the same treatment: the screen shows why the session aborted and how far it got, with the same copy and share buttons, and the last report is offered again when the wizard is reopened. The reason is masked like any error text, on the screen and in the report.

Records are streamed in pages rather than loaded all at once, so a library holding years of dense data - a bike computer's worth of heart rate samples - syncs within the memory of a small phone. Since 2.19.0 they are read from the phone's local copy of Health Connect; see [Read From The Local Copy](#read-from-the-local-copy).

Both phones choose their own range and their own categories. The exchange uses the record types both phones support.

## Both Directions At Once

The exchange is bidirectional within a single session. Both phones send and receive over the same connection at the same time, and each phone reports what it wrote.

The category selection controls what this phone sends. What it receives is decided by the other phone's selection, which is why the picker is framed as what to accept and shows the types both phones agreed on.

## Bluetooth, Not The Internet

The transfer runs over Bluetooth Classic RFCOMM on a private OpenVitals service identifier, so the app only ever connects to another OpenVitals.

This is a deliberate choice rather than a convenience. Any Wi-Fi or TCP socket on Android requires the `INTERNET` permission, which OpenVitals does not declare and actively removes from the manifest. Bluetooth Classic needs no such permission, so the transfer stays peer-to-peer with no network involved. See [Permissions](../app/permissions.md).

The host phone must be made discoverable, which Android asks about with its own dialog. Connecting to a phone for the first time triggers Android's standard pairing dialog; that bond is what encrypts the link.

## What The Pairing Code Protects

The two phones agree a fresh session key over the Bluetooth link: the host commits to a key, the guest sends its own, and only then does the host reveal. Both phones derive the same six digits from that exchange and show them, so the code is compared by the two users, never typed. Someone in the middle holds a different key with each phone and the codes differ; the commitment stops a search for a key that gives the same code. Every frame after the key exchange is sealed, so a changed, replayed, dropped or reordered frame ends the session. Both phones need 2.10.0 or later; an older version is refused at the handshake.

## Read From The Local Copy

Since 2.19.0 a phone sends what it holds in its [local copy of Health Connect](../app/health-connect.md#the-local-copy), not what it reads from Health Connect during the sync, so the slow first read of Health Connect is gone. A range the copy has not reached yet is read from Health Connect. A record saved on this phone that Health Connect has not taken yet is sent too. Received records are saved in the receiving phone's copy and given to its Health Connect at once when it can; while Health Connect refuses, they wait in the copy and show on every screen.

Workouts carry their segments, laps and perceived effort, and every record carries how it was made (by hand, recorded, automatic). A phone on an older version reads past these, and none of them changes a record's fingerprint, so it still recognises the records it already has.

## Re-Syncing Does Not Duplicate

Each record is identified by a fingerprint computed from its own content: the record type, its timestamps, and its values. Both phones compute the same fingerprint for the same logical record.

- Before exchanging, each phone fingerprints what it already has. An incoming record it already holds is counted as already present and is not written.
- Records that are written carry their fingerprint as the Health Connect client record ID, so Health Connect updates in place rather than duplicating.
- A receiving phone re-derives the fingerprint from the record it decoded rather than trusting the identifier the other phone sent, so a sync cannot overwrite an unrelated record.

Running the same sync twice therefore writes nothing new, and the two phones converge.

### Overwrite Existing Records

Health Connect can hold a record and still leave it out of its totals. Its activity sums count only the apps in its Data sources and priority list, and a record restored from a Health Connect backup or a phone transfer keeps the app that first wrote it as its source. When that app is not installed on the new phone, the record shows in Health Connect's own data browser and in the sync's "already had" count, but the dashboard reads zero steps for the day.

Since 2.15.2, ticking **Overwrite existing records** on the "What to accept" step makes this phone skip the fingerprint check and write every record the other phone sends, under OpenVitals, which Health Connect does count. The choice is local: the other phone sends what it sends either way, and keeps its own check unless its user ticks the box too. A record arriving twice in one session is still written once. Records OpenVitals already owns are updated in place, not duplicated, because the written records carry a client record version above any earlier write. The report notes that existing records were written again, and its "already had" count then covers only repeats within the session.

## Drinks, Foods, And What Is Kept Beside A Workout

Since 2.19.0 three more things the app keeps outside Health Connect travel with their category, between phones that both run 2.19.0 or later. An older phone never offers them, so it never sees them. Since 2.21.0 the notes on sleep are a fourth.

- **Drinks and foods** you made travel with the hydration and nutrition categories. An unchanged one is already present. When both phones changed the same one, the later change wins; deleting one is a change like any other. One last changed before 2.19.0 is added where it is missing and never replaces one. Each phone keeps its own order of the list. Since 2.20.0 a drink carries every nutrient it has. 2.19.0 kept only eleven (energy, protein, carbohydrate, fat, fiber, sugar, saturated fat, sodium, potassium, calcium and caffeine), and a phone still on it receives those.
- **Recording markers and the CoMaps guidance** of a workout travel with the workouts category, and are filed under the receiving phone's copy of that workout. A workout that already has markers on this phone keeps them.
- **Notes on sleep**, since 2.21.0, travel with the sleep category, for the sessions that start in the chosen range, between phones that both run 2.21.0 or later. A note is filed under the start of the session it was written on, which the sessions keep on the other phone, so it lands on the same night. When both phones changed a note, the later change wins; a removed note travels as a removal. They need no Health Connect permission. See [Sleep tracking](sleep-tracking.md#notes).

## Files

The **Files** category, off unless chosen, carries the medical documents you kept from imports, offline map packs, and elevation tiles. The picker shows how much this phone holds.

- Each phone first tells the other which files it holds and which kinds it takes, and only the files of a kind the other phone chose and does not hold are sent. A phone that did not choose files is sent none.
- A map or tile is the same file on both phones when its name and size match; a medical document when its content does.
- A file travels in pieces and is checked before it is filed. A link that drops mid-file starts that file over at the next sync.
- A medical document arrives with the records it gave, linked to the receiving phone's own source for them, the one its synced medical records are in.
- Files are the slowest part of a sync: Bluetooth moves a large map in minutes.

A phone on an older version is never sent a file.

## Medical Records

The medical records category carries the FHIR records in Health Connect. It appears when this phone may write medical records and read at least one medical category. Sync never asks for these permissions: the Medical records area asks the first time it opens.

- Medical records always sync in full, whatever range is chosen. A vaccination history cut at one year is not useful.
- Each record travels as it would in a FHIR export, with its source's address, name, and FHIR version. The receiving phone files it into its own source for the same origin, making one when needed, and runs the import checks. A source another app keeps on the receiving phone is left alone, as in an import.
- A record is identified by its source, type, id, and content. An unchanged record counts as already present. When the phones hold two versions of one record, the one with the later edit time (`meta.lastUpdated`) wins, and a version without one never replaces the other. Records typed in OpenVitals carry that time.
- Patient records go first. When they name someone other than the people on the receiving phone, or more than one person, that phone keeps none of the medical records from this sync, and the report says why. To move them anyway, export them on one phone and import them on the other, where the import checks the person with the user.
- Saved documents travel only with the [Files](#files) category.
- Since 2.20.0 the reminders to book a planned visit travel with this category too, whatever the range, and since 2.20.1 how often a visit repeats. They are kept in OpenVitals, not in Health Connect. The later change wins for each visit, and a reminder you removed travels as removed, so the other phone removes it as well. Both phones then remind.
- The report's medical line counts records added, already here, skipped, and not added.

See [Medical records](medical-records.md).

## Medications

The medications category carries the [medications](medications.md) tracked in OpenVitals and the log of their doses. They are kept in the app, not in Health Connect, so they need no permission and the category is always offered.

- A medication travels whole, with every version of its schedule and, since 2.21.0, the nutrients one unit holds and, since 2.22.0, how much is left at home, whatever range is chosen. Half a schedule would be a wrong schedule.
- A dose taken of a medication with nutrients writes a nutrition record on the phone where it was logged. That record travels with the nutrition category like any other; the receiving phone does not write a second one for the synced dose. See [Medications](medications.md#nutrients).
- Doses follow the range, by the day they count on.
- The later edit wins, for each medication and for each dose. The older copy is left as it is on the phone that has the newer one: it is counted as neither added nor refused.
- A deleted medication travels as a mark with nothing in it but its id and the time. The other phone deletes its copy and its doses too, and does not send it back. A medication edited on one phone after it was deleted on the other comes back, because that edit is the later one.
- An undone dose travels as a log taken back, so it is undone on the other phone too.
- A dose whose medication is not on the receiving phone, or is deleted there, is not written.
- A medication with a kind of schedule the receiving phone's version does not know is left alone whole, until that phone is updated. Nothing is guessed about when a dose is due.
- Reminder settings do not move, nor does what a phone did about each reminder: they are alarms on one phone. A medication that arrives is reminded of on a phone whose reminders are on.
- The record a tracked medication has in medical records is a medical record, and travels with that category.

## While The Sync Runs

A quiet ongoing notification, "Syncing with another phone", asks the user to keep both phones nearby. It exists so Android does not kill the app while the user is looking at something else.

The transfer belongs to the wizard screen: switching to another app is fine, but navigating away from the wizard inside OpenVitals ends the session. A sync also will not start while an activity recording is running; the recording has to be finished or discarded first.

## Permissions

Sync asks for nearby-device Bluetooth permissions, and for location on Android versions before 12 where classic Bluetooth discovery requires it. It then asks for the Health Connect read and write permissions for the record types it can exchange, and finally, on the host, for Android's discoverable window. It never asks for medical permissions.

Since 2.20.0 that includes skin temperature, so the skin temperature records a watch or ring wrote can be copied to the other phone. OpenVitals otherwise only reads skin temperature: it asks for its write permission only for a sync or a [backup](backup.md) restore.

## Privacy

Records move directly between the two phones over Bluetooth and are written to the local copy of Health Connect and then to Health Connect on each device. Nothing is uploaded, and the app has no internet permission to upload with. The most recent sync report is stored locally as a text file in the app's own storage; only the latest one is kept.
