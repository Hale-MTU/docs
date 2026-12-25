# Connected Apps

> **Status:** Current behavior.
> **Audience:** Users.
> **Related:** [Privacy](privacy.md), [Watches](watches.md), [Xiaomi S400 scale](scale.md), [OpenLink](../openlink/index.md).

Other apps on the same phone can ask to use OpenWatch through [OpenLink](../openlink/index.md), a connection that works only inside the phone. OpenVitals is the first. Health data still travels through Health Connect; OpenLink carries what Health Connect has no place for: your body profile, the state of your watches and scale, a watch's or a sensor's live readings while an app records an activity, a run's dynamics, the ECGs a watch kept, and the elevation tiles OpenVitals hands over. Nothing goes over a network.

## Who may connect

- **OpenVitals** connects without asking, whether it came from Google Play or from GitHub, because OpenWatch knows it by its name and its signing key together. It still appears on the Connected apps screen, where you can take anything back.
- **Any other app** waits for you. It heads the Connected apps list, marked **Asks to connect**, with what it asks for and **Allow** and **Block**; an app can open that screen for you from a tap, as OpenVitals' **Open OpenWatch to approve** does. Until you answer, the app gets nothing. Up to 0.3.0 the home screen also showed a card for such an app; since 0.4.0 it does not, since any app could raise one.
- **An app that uses OpenVitals' name** but is not signed by the OpenVitals project is treated as any other app, and its card warns that it calls itself OpenVitals without the project's signature. Allow it only if you built or installed it yourself and trust where it came from.
- **An app that takes another app's name**, one whose package is not that app's, gets a warning on its card too, since 0.4.1.

An app whose signing certificate changes, a different app under the same name, starts over and has to ask again.

The warning shows the first digits of the app's signing key. OpenVitals is signed with one of these two:

| Where it came from | Signing key |
| --- | --- |
| Google Play | `20C6 E4EC E8D9 33ED` |
| GitHub releases and nightly builds | `0416 C065 1543 E951` |

Up to 0.6.0, OpenWatch held the wrong key for OpenVitals from Google Play, so that copy got the warning too. If your card shows `20C6 E4EC E8D9 33ED`, it is the real OpenVitals and you can allow it.

## What an app may be allowed

| Permission | What it means |
| --- | --- |
| See your watches and scale | Their names, battery and last sync, and a request to sync one. OpenVitals uses this for its dashboard tile and its sync button. |
| Share your body profile | Birth year, sex, height and weight, both ways, so you enter them once. |
| Keep your watch streaming | While the app records an activity, OpenWatch keeps the watch's live readings flowing. Since 0.11.0 the app can also say where its recording stands, about once a second (the time, distance, speed, climb and calories), which OpenWatch shows on a Huawei band that can display a phone's workout and keeps nowhere. After 0.11.2 the band shows it only once you turn on **Phone workouts on the band** on its screen. |
| Receive heart rate and steps | The watch's live heart rate and steps, while the app records, and to that app only; since 0.11.0 a Huawei band's cadence too, and since 0.12.0 a bike sensor's power, cadence, speed and wheel distance and a foot pod's speed and cadence. The heart rate of earbuds through LibrePods is read back from Health Connect, so it goes only to an app that Health Connect itself lets read heart rate, marked as stored there already. |
| Share settings | The daily goals for steps, active energy and water, both ways; the units OpenWatch shows; and the three drink sizes a Garmin watch's hydration widget offers. Since 0.6.0, the drink sizes since 0.7.0. |
| Hand over elevation tiles | The app hands OpenWatch its elevation tiles; OpenWatch keeps a copy and takes a Garmin activity's altitudes, and since 0.11.0 a Huawei workout's, from them where they cover the whole route. OpenVitals does this while its altitude correction is on. The copy is deleted when the app is removed, forgotten, blocked or loses this permission. Since 0.7.0. |
| Read run dynamics | The dynamics a Wear OS watch works out after a run (cadence, step time variation, estimated ground contact and flight time, impact, arm swing, forearm angle, the two feet's difference), for the last 90 days. OpenVitals shows them on a run's detail. Since 0.7.0. |
| Read the ECGs you recorded on your watch | The ECGs measured on a Samsung watch with OpenWatch, and since 0.12.0 those a Huawei watch recorded, each with its trace, its heart rate and the description of its rhythm, for the last 90 days. A Samsung watch's trace keeps the recording's shape, with its height scaled to draw, so it is not a calibrated measurement. A switch of its own. OpenVitals reads them, since its 2.22.3, only for a [health report](../openvitals/features/health-report-export.md) you ask to include them. Since 0.9.3. |

Notifications, calendar events, music, saved locations and the scale's key are never shared.

## The Connected Apps screen

Open **Settings, Connected apps**. Each app that asked has a card that says:

- whether it is **connected**, **asks to connect**, or is **blocked**;
- the app's package name and the key it is signed with, since 0.4.1, so two apps of the same name can be told apart;
- **In use now** while the app is bound to OpenWatch, otherwise when it was **last connected**;
- what its recording is doing, such as **Recording: streaming heart rate from Venu 3**, or that it is waiting for the watch's first reading;
- when its **last profile** arrived.

While the screen shows, a touch that passes through another app's window is dropped and, on Android 12 and newer, other apps' overlays are hidden, so no app can draw over **Allow** or a switch.

Each permission has a switch; turning one off takes effect at once and ends anything running under it. **Block** stops the app entirely. **Forget** removes it: it asks again the next time it connects, except OpenVitals, which is allowed again at once. **Unblock** forgets a blocked app, so it can ask again.

## Body profile

**Settings, Body profile** holds the birth year, sex, height and weight that the scale's body composition and the calorie estimates for walking, watch workouts and imported workouts need. Without a weight there is no calorie estimate, and the sync card says so. With OpenVitals connected and the profile shared, the screen says **Kept in sync with OpenVitals**, with when it last changed. The newest change wins, on either side: edit it in OpenVitals or in OpenWatch, and the other app takes it the next time they connect.

A weight or height Health Connect holds is shown beside the field and is used in place of the one typed here.

## While another app records

When an app keeps a watch streaming for its recording, OpenWatch shows a silent notification, **Streaming heart rate to OpenVitals**, naming the watch. It goes when the recording stops. The watch's radio and battery are working for that app, so it is never invisible.

The live readings go only to the app that asked, while its recording runs, and OpenWatch stores none of them; the watch's own record of the same minutes arrives with the next sync.

## In OpenVitals

OpenVitals shows its side under **Settings, OpenWatch**: whether OpenWatch is installed, waiting for your approval, blocked, or connected, and when connected, the watches it sees, what OpenWatch allows, and when the body profile last synced, with a button to sync it now.
