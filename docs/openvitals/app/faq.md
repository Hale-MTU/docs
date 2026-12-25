# FAQ

## Does OpenVitals Upload My Health Data?

No. The local OpenVitals app does not ship app-level internet permission and does not upload health data to an OpenVitals server.

Health data is read from Health Connect on device. OpenVitals keeps a local copy of what it reads, in its private storage on the phone, so screens open without waiting on Health Connect; see [The Local Copy](health-connect.md#the-local-copy). Entries explicitly saved by the user are written back to Health Connect.

## Can Another App Read My OpenVitals Data?

Only if you let it. Settings, Share with other apps is off by default. With it on, an app must still ask Android for each kind of data, and you allow or deny each one in Android's own dialog. OpenVitals stays offline either way, but an app you allow can send what it reads elsewhere, so allow only apps you trust. See [Share with other apps](../features/data-sharing.md).

## Why Does OpenVitals Ask For Many Health Connect Permissions?

OpenVitals has dashboard and detail screens for many health areas: activity, sleep, heart, body, hydration, nutrition, mindfulness, vitals, and cycle tracking.

Users do not need to grant everything. The dashboard can work with partial permissions, and cycle tracking is grouped separately so it can be granted or skipped explicitly.

## Why Is Cycle Tracking Separate?

Cycle data is sensitive. OpenVitals requests cycle permissions as their own Health Connect category in onboarding and Settings, so those records are shown only after the user grants that category.

## Why Can I Not See Old Data?

Health Connect restricts access to older records unless Health history access is granted. Open Health Connect permissions and grant history access if older data should be included.

OpenVitals copies your Health Connect data into its local copy newest first: the recent days of every data type come first, then it goes back through the history over the next few times you open the app. Settings, Health Connect, Local copy says whether it is still copying your history.

Until the copy reaches a range, that range is read from Health Connect, which can refuse for its rate limit. When that happens the dashboard shows a banner with a countdown while a tile waits, and reloads the missing tiles by itself once Health Connect answers again; there is no need to pull to refresh, which only spends more of the limit.

## Can OpenVitals Edit Records From Other Apps?

No. OpenVitals keeps third-party records read-only.

OpenVitals-created hydration, activity, mindfulness, body, and vitals entries can be edited later, but ownership is checked before updating Health Connect records.

## Why Do Routes Need Separate Approval?

Workout route data is treated as sensitive Health Connect data. Some route access must be approved manually from Health Connect settings.

## Why Does GPS Recording Need Location Permission?

OpenVitals needs precise location to record route-backed activities. Without it, the app cannot record reliable GPS tracks.

## Why Does OpenVitals Need Bluetooth Permission?

To copy your records to [another phone nearby](../features/device-sync.md). Since 2.24.0 that is its only use: a recording's sensors, such as a heart rate strap or a bike's power meter, pair in [OpenWatch](../../openwatch/standard-devices.md), which hands their readings to OpenVitals on the phone. Up to 2.23.0 OpenVitals also used Bluetooth to connect to those sensors itself; see [Sensors](../features/ble-sensors.md).

Bluetooth permissions do not add internet access.

## Can OpenVitals Sync My Watch Or Scale?

Not by itself. Support for watches, scales, blood pressure monitors and sensors (Garmin, Wear OS and Huawei watches, the Xiaomi S400 scale, Omron monitors, and devices on the standard Bluetooth health profiles) is the separate [OpenWatch](../../openwatch/index.md) app. It writes what those devices record to Health Connect, and OpenVitals reads it from there like any other source. With OpenWatch installed, OpenVitals also shows the paired watch on its dashboard and can use a watch's live heart rate while it records an activity; see [Smartwatches](../features/smartwatches.md).

Any other watch syncs through [Gadgetbridge](https://gadgetbridge.org) or your vendor's app, so its data lands in Health Connect too.

## Why Does OpenVitals Need Notification Permission?

Notification permission is used for:

- Persistent activity recording notifications.
- User-started Apple Health import progress.
- Optional hydration, mindfulness, cycle and medication reminders.

Reminders are local and optional.

## Is OpenVitals A Medical App?

No. OpenVitals shows wellness context from Health Connect records. Sleep score, cardio load, vital context, Body Energy, readiness, and metric interpretation cards are not medical diagnosis or treatment advice.

## Does OpenVitals Work Without Google Play Services?

OpenVitals does not depend on Google Play Services for core app logic.

Health Connect availability depends on Android version and device setup. Android 14 and newer include Health Connect as part of the system. Android 13 and older normally use the separate Health Connect app.

## What Is The Connected App?

The connected app is [OpenBridge](../../openbridge/index.md), a separate app that can reach the internet so that OpenVitals never has to. It reads only what you [share with it](../features/data-sharing.md), and sends nothing until you connect a service and tell it to. It also [downloads offline maps](../../openbridge/maps.md) for OpenVitals.
