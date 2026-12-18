# Smartwatches

> **Status:** Current behavior.
> **Audience:** Users.
> **Related:** [OpenWatch](../../openwatch/index.md), [Bluetooth LE sensors](ble-sensors.md), [Health Connect](../app/health-connect.md), [Recording of activity](activity-recording.md), [Feature map](feature-map.md).

OpenVitals does not pair watches itself. It reads what a watch recorded from Health Connect, whichever app put it there:

- **Garmin, Wear OS and Huawei watches** sync through [OpenWatch](../../openwatch/index.md), a separate app from the same project. It pairs a Garmin watch over Garmin's own Bluetooth protocol, a Huawei or Honor band or watch over Huawei's (since OpenWatch 0.10.0), or a Wear OS watch running the OpenWatch watch app, with no vendor account and no internet, and writes what the watch recorded to Health Connect. See [OpenWatch's Watches page](../../openwatch/watches.md).
- **Any other watch** syncs through **[Gadgetbridge](https://gadgetbridge.org)**, a free, open-source companion app that supports many watch brands, or through **your vendor's own app**, if it writes to Health Connect.

Up to OpenVitals 2.16.0, OpenVitals synced Garmin and Wear OS watches itself; an updated OpenVitals says once that this moved to OpenWatch. Records it wrote then stay in Health Connect.

Once a watch's data lands in Health Connect - whichever way it got there - OpenVitals picks all of it up: steps, heart rate, resting heart rate, HRV, sleep sessions and stages, SpO2, VO2 max, respiratory rate, workouts with their routes, and everything else in the app's [read coverage](../app/health-connect.md).

## With OpenWatch Installed

OpenVitals and OpenWatch talk on the phone through [OpenLink](../../openlink/index.md). OpenWatch decides what OpenVitals may do, on its [Connected apps](../../openwatch/connected-apps.md) screen; OpenVitals from Google Play or from GitHub is allowed without a prompt.

- **Dashboard tile.** The OpenWatch tile shows the watch synced most recently, with its battery and last sync, and a button that asks OpenWatch to sync it now. While OpenWatch waits for your answer, the tile says so and opens the request.
- **Settings, OpenWatch.** One status line, not installed, waiting for approval, blocked, or connected, and when connected, the watches OpenWatch sees, what it allows, and when the body profile last synced, with **Sync body profile now**.
- **Body profile.** Birth year, sex, height and weight are kept the same in both apps, the newest change winning. The body profile screen says **Kept in sync with OpenWatch** while it is.
- **Daily water goal.** A goal you chose in OpenVitals goes to OpenWatch, and a newer one set there comes back and re-plans the hydration reminders. The 2 L default is never sent, and a goal under the 0.25 L floor is raised to it. OpenWatch shows it on a Garmin watch's hydration widget. Since OpenVitals 2.18.0 and OpenWatch 0.6.0.
- **Units.** OpenWatch shows its screens in the units OpenVitals uses, metric or imperial. This goes one way. Settings, OpenWatch lists it as Share your daily hydration goal and your units.
- **Garmin drink sizes.** Since OpenVitals 2.19.0, Settings, OpenWatch sets the three quick drink sizes of a Garmin watch's hydration widget, in your hydration unit. Sizes never chosen here leave the watch's own alone. With OpenWatch's release after 0.6.0. See [Hydration](hydration.md#drink-sizes-on-a-garmin-watch).
- **Elevation tiles.** Since OpenVitals 2.19.0, the elevation tiles you imported go to OpenWatch while Correct altitude from tiles is on, and OpenWatch corrects the altitudes a Garmin watch records with them. With OpenWatch's release after 0.6.0. See [Elevation correction](elevation-correction.md#watch-activities-from-openwatch).
- **Running dynamics.** Since OpenVitals 2.20.0, a run recorded with OpenWatch's Wear OS watch app shows a Running dynamics card on its detail: cadence, step time variability, ground contact and flight time (both estimates), impact at the wrist, arm swing, forearm angle, and the left/right balance of impact and contact, each beside the mean of your earlier runs in the last 90 days once there are three. OpenWatch works them out from the watch's motion sensors; OpenVitals reads them and keeps them on the phone, since Health Connect has no record type for them. Settings, OpenWatch lists it as Read your runs' dynamics from the watch. Needs OpenWatch 0.7.0. Since OpenVitals 2.21.0 most of the figures also have a chart over the run, a point a minute. See [Running dynamics](activity-metrics.md#running-dynamics) for the card and [Running dynamics](running-dynamics.md) for what each figure means and how to train with it.
- **ECG.** Since OpenVitals 2.22.2, Settings, OpenWatch lists OpenWatch's ECG permission on a line of its own, "Read the ECGs you recorded on the watch". OpenVitals reads no ECG yet.
- **Live heart rate while recording.** While an activity records, OpenVitals asks OpenWatch to keep the watch streaming and uses its live heart rate as the recording's heart rate sensor. A Bluetooth LE strap you added still wins. OpenWatch shows a notification while it streams.

OpenVitals connects only to an OpenWatch signed by the project's key. An app installed under OpenWatch's name with another key is sent nothing: Settings, OpenWatch says it was not signed by the OpenWatch project and shows its signing key, and connects only after **Connect anyway**, a choice that holds for that key. Connect anyway only if you built or installed it yourself.

A watch that broadcasts its heart rate over Bluetooth LE can also be added as a [sensor](ble-sensors.md), without OpenWatch.

## Recording On The Watch

Since OpenVitals 2.18.0 a workout can be handed to the watch: when OpenWatch reports a connected watch that can record the chosen activity, the start screen offers **Record on**, with the watch's name, and OpenVitals then only pauses, resumes and finishes it, while OpenWatch saves it to Health Connect. OpenWatch offers it since 0.6.0.

Since OpenVitals 2.22.2, with OpenWatch 0.9.3, a workout recorded on the watch that gets no position says so: the recording screen asks you to open OpenWatch on the watch and check that Location is on and that OpenWatch may use it, until the watch has its GPS back.
