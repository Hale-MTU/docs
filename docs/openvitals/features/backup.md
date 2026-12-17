# Backup

> **Status:** Current implemented behavior.
> **Audience:** Users and contributors.
> **Implementation:** `features/backup`, `features/devicesync/store`, `features/settings`.
> **Navigation:** `Screen.SettingsBackup`; settings section `BACKUP`.
> **Related:** [Feature map](feature-map.md), [Sync with another phone](device-sync.md), [Settings and preferences](settings-and-preferences.md), [Permissions](../app/permissions.md), [Privacy](../app/privacy.md).

Since 2.20.0 OpenVitals can save a backup: one password-encrypted file with everything OpenVitals can hand to another copy of itself. It is written on the phone to a place you pick, and restored the same way. There is no account, no server, and no network step.

It is reached from Settings, Backup.

## What A Backup Holds

A backup holds what [Sync with another phone](device-sync.md) carries, with nothing left out by a date range:

- the Health Connect records OpenVitals may read, medical records among them;
- the cycle journal, the excluded cycles, the declared contexts, the pill scheme and its taken days;
- since 2.21.0, the notes you wrote on [sleep](sleep-tracking.md#notes) sessions;
- the tracked [medications](medications.md) with their schedule history and, since 2.21.0, their nutrients, since 2.22.0, how much of each is left, and the dose log;
- the drinks and foods you made;
- a workout's recording markers and CoMaps guidance;
- the reminders to book a planned visit in [medical records](medical-records.md), and how often a visit repeats;
- when chosen, files: kept medical documents, offline map packs and elevation tiles. They are off unless ticked, because they can be large.

It also holds, when chosen, the app's settings: units, language and theme, goals, the dashboard's order and tile sizes, the reminders, the body and caffeine profiles, the recording options and the other choices made in Settings. Phone sync does not carry these; only a backup does.

Some of what is stored beside the settings describes the phone and not you, and stays out: the app lock, onboarding and the accepted privacy policy, notices already seen, permissions already asked for, paired watches and sensors, the home-screen widgets placed, and what is shared with other apps. The diagnostic reports stay out too.

The export has three checkboxes: **Health data**, **Settings** and **Files**. Health data and settings are ticked to start with, and any one can go in alone.

Exporting needs only read access. A record type this phone may read and not write still goes in: the phone that restores it may have the write access this one lacks. Restoring a type needs both, to write it and to know what is already there. When some Health Connect access is missing, the screen says so and offers to ask for it. Skin temperature, which OpenVitals otherwise only reads, has a write permission for this and for phone sync; it is asked for there and nowhere else.

Records start in 2000 at the earliest and end when the export starts, as in a sync of "Everything".

## Export

1. **Export encrypted backup.**
2. **Set a password**, twice. It must be at least 8 characters. The screen says that the password cannot be recovered. Health data, settings and files are checkboxes here; at least one must be ticked.
3. **Choose where to save.** Android's file picker opens with a name such as `openvitals-2026-12-06.ovbk`. The phone's storage, a card, a USB drive and any app that offers a place there all work, and OpenVitals needs no storage permission.
4. The file is written, and the screen counts the records. Switching to another app is fine; leaving the backup screen inside OpenVitals stops the export and deletes the half-written file.
5. The result lists what went in, by category.

## Restore

1. **Restore from backup**, and pick the file.
2. **Enter the password.**
3. The whole file is read and checked before anything is written. A wrong password, a file that is not a backup, one from a later version, or one that is damaged or cut short ends here with its own message, and nothing has been restored.
4. **The preview** shows the day the backup was saved, the app version that saved it, how many things each category holds, and what this phone will skip: a category it has no Health Connect access for, or data from a later version it does not know. When the file holds both data and settings, two checkboxes let you take one and leave the other.
5. **Restore.** The result shows what was added, what was already here, and what was not restored.

### A Restore Merges

A restore adds what the phone does not have. Nothing on the phone is deleted, and restoring the same backup twice adds nothing twice. It uses the rules a sync uses, described in [Re-Syncing Does Not Duplicate](device-sync.md#re-syncing-does-not-duplicate): a Health Connect record is recognised by a fingerprint of its content; for a journal day, a sleep note, a medication, a dose, a drink or a food edited on both sides, the later edit wins.

**Overwrite existing records** makes the restore write the records the phone already has, as the backup has them. It is the same option as in a sync and exists for the same case: records Health Connect lists but leaves out of its totals. See [Overwrite Existing Records](device-sync.md#overwrite-existing-records).

There is no "replace" that wipes the phone first. OpenVitals can delete from Health Connect only what it wrote itself, so a wipe would be partial, and it cannot be undone.

Settings do not merge: a setting in the backup replaces the phone's, and a setting the backup does not hold is left as it is. The reminders plan their alarms again from the restored settings. Because the app reads much of its settings once at start, the result offers **Restart OpenVitals**; until then some screens show the settings from before.

Medical records go through the import checks. When the backup's Patient records name someone other than the people on this phone, or more than one person, none of its medical records is restored and the result says why.

A restore that stops part-way leaves what it had added. Running it again adds the rest.

## While It Runs

A quiet ongoing notification says what is running: writing, checking or restoring a backup. It exists so Android does not stop the app half-way through a file while you are looking at something else.

The work belongs to the backup screen, as a sync belongs to its wizard: switching apps is fine, navigating away inside OpenVitals ends it. A backup or a restore will not start while an activity recording is running; the recording has to be finished or discarded first.

## The File

The format is versioned and read as a stream, so a backup of any size is written and read a batch at a time.

```text
"OVBK" | container version (1 byte) | header length (2 bytes) | header (JSON, in the clear)
then chunks, each: kind (1 byte) | length (4 bytes) | AES-256-GCM ciphertext
```

- **The header** names how the key is made and nothing about the content: PBKDF2-HMAC-SHA256, its rounds (600,000) and a random 16-byte salt, AES-256-GCM, and a random 7-byte nonce prefix.
- **The key** is PBKDF2-HMAC-SHA256 of the password, which is first put in Unicode's composed form (NFC), so the same word typed on two keyboards is the same password.
- **Each chunk's nonce** is the prefix, the chunk's place in the file, and its kind. Every chunk is also bound to the header. A chunk that was changed, moved, dropped or cut off the end does not open.
- **The first chunk** is the manifest: content version, time saved, app version, and the record types chosen.
- **Record chunks** are the batches a phone sync sends, as gzipped JSON. A record is carried the same way in a backup and in a sync.
- **The last chunk** closes the file with its totals by record type. A file without it, with totals that do not match, or with anything after it, is damaged.

A later version can add record types and manifest fields without a new container version: a reader skips a type it does not know and counts it in the preview. A change to the layout above is a new container version, and an older app refuses such a file as "made by a newer version" and does not guess.

Nothing in the file is readable without the password except that it is an OpenVitals backup, how its key is made, and how large it is.

## Privacy

Everything happens on the phone. The file goes only where you save it; OpenVitals has no internet permission to send it anywhere.

The password is never stored, logged, or written into the screen's saved state. The password fields declare no autofill type and switch off the keyboard's suggestions, and while one is on screen the window is kept out of screenshots, screen recordings and the recents thumbnail. Log lines carry counts and error types only.

A backup is as private as its password: anyone with the file and the password can read the health data in it. The password is the only thing that protects a copy left on a shared drive. See [Privacy](../app/privacy.md#backup).
