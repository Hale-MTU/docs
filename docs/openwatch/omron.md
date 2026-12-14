# Omron Blood Pressure Monitors

> **Status:** Current behavior, since OpenWatch 0.9.0. Experimental.
> **Audience:** Users.
> **Related:** [Standard Bluetooth devices](standard-devices.md), [Permissions](permissions.md), [Privacy](privacy.md).

OpenWatch reads the Omron monitors that keep their readings behind Omron's own encrypted protocol, not the standard Blood Pressure profile, and saves each reading to Health Connect, where OpenVitals and other apps read it. Everything travels over Bluetooth between the monitor and the phone; the app has no internet permission.

## Supported Monitors

| Monitor | Model | Status | What was checked |
| --- | --- | --- | --- |
| Omron X2+ Connect | HEM-7188T1 | Tested | Pairing, and each new reading saved with its pulse on a sync; the monitor's clock set from the phone |
| Omron M2+ Connect | HEM-7188T1 | Expected | The same model under another name |

A monitor on the standard Blood Pressure profile is a [standard Bluetooth device](standard-devices.md). If another Omron model pairs or fails to, [open an issue](https://github.com/Hale-MTU/OpenWatch/issues) with its model number.

## One App at a Time

The monitor keeps one registered app. Once you add it to OpenWatch, the Omron app stops syncing with it until you pair it there again. It works the other way too: pair the monitor with the Omron app or another phone, and OpenWatch's next sync says to pair it again.

Using the Omron app beside OpenWatch on the same monitor is not supported.

## Add a Monitor

1. In OpenWatch, add a device from the home screen and look under **Other devices**.
2. Hold the monitor's Bluetooth button until its display blinks `-P-`.
3. Pick the monitor in the list and pair while `-P-` still blinks.

Do not pair the monitor in Android's own Bluetooth settings: it then refuses the app. OpenWatch removes such a pairing when you add the monitor. Android shows no pairing request and no device dialog; the monitor and the phone agree a key of their own, which the phone keeps encrypted.

A monitor that is not in pairing mode is not dialled, and the app says to put it there.

## Readings

A reading reaches Health Connect soon after you take it, with the phone in range and its Bluetooth on. The monitor's own broadcast says it holds a new reading; OpenWatch then connects, reads it and disconnects, with the app closed too. On Android 11 and older, with the phone idle, Android may hold that sync back for a while.

- **Sync monitor**, on the monitor's screen, reads it at once.
- **Sync when a reading is taken** turns the automatic sync off. The monitor is then read only when you tap Sync monitor. A monitor has no sync schedule.
- **Each reading** is written as a blood pressure record, and its pulse as a heart rate.
- **A reading's time** is counted back from the monitor's clock at the sync, so a clock that drifted still dates it right. A sync sets the monitor's clock from the phone's when it is off by more than a minute.
- **The monitor keeps thirty readings.** With the automatic sync off, sync before it has taken thirty new ones.

The monitor's screen lists its last readings, newest first, with what the monitor flagged on each: an irregular pulse, movement during the measurement, a loose cuff. Health Connect has no place for those, so they stay in OpenWatch.

## Readings From Before You Added It

A sync saves only readings taken after you added the monitor. Those it held before are listed on its screen and marked as not written. **Save earlier readings** writes them to Health Connect, each at the date the monitor gave it. Adding the monitor a second time writes no reading twice.

A reading the monitor took before its clock was ever set, or after a change of batteries, has no date and is never written.

## When a Sync Says to Pair Again

The monitor no longer keeps OpenWatch's key: it was paired with the Omron app or another phone, or reset. Hold its Bluetooth button until `-P-` blinks and add it again. Readings already in Health Connect stay there.

## Permissions

The records need Health Connect's write permissions for blood pressure and heart rate. They are listed on OpenWatch's "What OpenWatch reads and writes" screen and on the [Permissions](permissions.md) page.

## Remove a Monitor

Remove device on the monitor's screen forgets the monitor, its key and the readings OpenWatch kept from its memory. Records already in Health Connect stay there.
