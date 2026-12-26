# OpenBridge Privacy Policy

OpenBridge passes data from [OpenVitals](../openvitals/index.md) to a service you connect, downloads maps for OpenVitals, and downloads satellite data for [OpenWatch](../openwatch/index.md)'s watches. It sends nothing until you connect a service and tell it to send.

OpenBridge is published by Mittetulundusühing Hale (MTÜ Hale), a non-profit association registered in Estonia, registry code 80677610. Privacy contact: [hello@hale.ngo](mailto:hello@hale.ngo).

OpenBridge:

- Has no account of its own, and Hale runs no server for it.
- Does not include ads or an analytics SDK.
- Reads only the OpenVitals data groups you allow, one Android permission each. Change them in Android's settings for OpenBridge.
- Keeps no copy of your health data. It reads from OpenVitals when you look at a screen or send something.
- Does not sell data, does not use it to train AI models, and passes it to no one but the service you sent it to.

## What OpenBridge reads from OpenVitals

OpenVitals shares nothing until you turn on Settings, Share with other apps there. OpenBridge then asks Android for each data group it needs, and you allow or deny each one.

Under **Shared data** you can open any group you allowed and see its latest values. OpenBridge reads the group when you open it. What it reads stays on that screen and is not sent anywhere.

## Maps for OpenVitals

When you download a map, OpenBridge asks the Mapsforge mirror of Hochschule Esslingen for it: first the start of the map file, to read the area it covers, then the map and the elevation tiles of that area.

**Sent to the mirror**

- Which files your phone downloads: the region's map and its elevation tiles, which shows the region you picked.
- Your phone's IP address, as with any download, and a user agent naming OpenBridge, its version and its source code.

No health data and no route goes to the mirror. The region is the one you pick; OpenBridge does not choose it from your workouts.

**Kept on your phone**

- The downloaded map and tiles, until OpenVitals has imported them or you delete them. OpenVitals deletes each file from OpenBridge once it has its copy.
- For each OpenVitals build, the regions it took with the day their map was made, and the elevation tiles it took, so that OpenBridge does not download them again. This stays until you clear OpenBridge's data or uninstall it.

The mirror is run by Hochschule Esslingen, under its own terms.

## Satellite data for OpenWatch

This is in OpenBridge since 0.3.0. See [Satellite data for watches](satellites.md).

A Huawei watch asks OpenWatch for satellite data so its GPS finds a position sooner. OpenWatch has no internet permission, so it asks OpenBridge on your phone. Both switches below are off until you turn them on, and OpenBridge downloads only when OpenWatch asks.

**With "Satellite data for watches" on**, OpenBridge downloads the satellites' current orbits, at most every 15 minutes, from BKG, Germany's federal agency for cartography and geodesy (`igs.bkg.bund.de`).

**With "Predicted orbits from Huawei" on as well**, it downloads one file, usually once a day, from Huawei's servers (`configserver-dre.platform.hicloud.com` and `*.dbankcdn.com`). This needs no Huawei account.

**Sent to BKG, and to Huawei only with its switch on**

- Which file your phone downloads.
- Your phone's IP address, as with any download, and a user agent naming OpenBridge, its version and its source code.

No health data, no location and nothing about your watch goes to either. BKG and Huawei act under their own terms.

**Kept on your phone**

- The last files downloaded and what OpenBridge made from them, until newer ones replace them or you turn the switch off. Only OpenWatch can read what was made for its watches.

## VertMatch

VertMatch is off in OpenBridge for now, so nothing is sent to it. What follows applies once it is on.

[VertMatch](https://vertmatch.run) is a training service run by its own company, with its own privacy policy. OpenBridge talks to it only after you connect it.

**Sent to VertMatch**

- **The workout you tap Send on**, as a file: its start and end time, sport, duration, distance, calories, heart rate, speed and cadence. If you allowed workout routes, also its GPS route, which shows where you were.
- **An id for that workout**, so that sending it again changes nothing.
- **A request to delete a workout you sent**, when you delete it in OpenVitals or tap Remove from VertMatch.
- **Your time zone**, when the training summary is loaded, so that "this week" means your week.

Nothing else is sent. No other workout, and no sleep, heart, body, nutrition or cycle data.

**Received from VertMatch**

- Your goal race: its name and date.
- With VertMatch Premium, your training load, fitness and fatigue for the last seven days.

OpenBridge shows these on its VertMatch screen and does not store them.

**Kept on your phone**

- Your VertMatch sign-in (tokens), encrypted with a key in the Android Keystore. A backup restored on another phone cannot read it.
- The ids of the workouts you sent, so OpenBridge can delete them on VertMatch when you delete them in OpenVitals.

**Disconnect VertMatch** deletes both from your phone. Workouts already on VertMatch stay there until you delete them, and the permission you gave OpenBridge stays in your VertMatch account until you remove it there.

Sign-in happens in your browser on VertMatch's own page. OpenBridge never sees your VertMatch password. Everything goes over HTTPS, and OpenBridge writes no token, file or id to the system log.

## Changes

This page changes when OpenBridge changes what it reads, sends or keeps.

Last updated: 2026-12-26.
