# OpenBridge

OpenVitals is offline: it has no internet permission. OpenBridge is a separate app, published by [Hale](https://hale.ngo) like [OpenVitals](../openvitals/index.md), that reads the data OpenVitals shares and can reach the internet, so it can pass that data on to other services. It also [downloads maps](maps.md) and elevation tiles for OpenVitals and, since 0.3.0, [satellite data](satellites.md) for a Huawei watch paired in [OpenWatch](../openwatch/index.md). The first online service is [VertMatch](vertmatch.md), off for now: VertMatch has not approved OpenBridge yet. What OpenBridge reads, sends and keeps is in [Privacy](privacy.md).

## Install

OpenBridge 0.4.1 downloads [maps for OpenVitals](maps.md) and [satellite data for watches](satellites.md), and shows you what OpenVitals shares with it. It sends none of your health data anywhere yet. It speaks English and 20 more languages, and follows the phone's language and dark mode.

| Channel | Use when |
| --- | --- |
| F-Droid (Hale's repository) | You want updates in an F-Droid client: add `https://hale.ngo/fdroid/repo`, with the fingerprint and QR code at [hale.ngo/fdroid](https://hale.ngo/fdroid/). It holds the same signed APK as the GitHub release, within an hour of it. |
| GitHub releases | You want the signed APK, or the signed debug build. [Releases](https://github.com/Hale-MTU/OpenBridge/releases) |
| Nightly | You want the newest build: the [`nightly` prerelease](https://github.com/Hale-MTU/OpenBridge/releases/tag/nightly) on GitHub, rebuilt every night when something changed, or Hale's nightly F-Droid repository, `https://hale.ngo/fdroid/nightly/repo`. |

It needs Android 8.0 (API 26) or newer and OpenVitals 2.18.0 or newer, with Settings, Share with other apps turned on. Install OpenVitals first (see [OpenVitals builds](#openvitals-builds)).

## How it gets data

OpenVitals shares data through a read-only content provider, split into 11 groups: activity, workouts, routes, sleep, heart, vitals, body, nutrition, recovery, cycle and sexual activity.

1. In OpenVitals, turn on Settings, Share with other apps. It starts off.
2. In the bridge, open **Shared data** and tap **Allow** on a group. Android shows its own dialog for each group. Take a permission back in Android's settings for the bridge: the same screen has a link to them.
3. Tap a group you allowed to see its latest values. For a route, the bridge shows only how many points it has.

No online service uses the groups yet, so allow just the ones you want to look at. Maps and satellite data work without them.

The bridge reads, when you open a group:

- **daily:** the last 7 days
- **samples:** the last 24 hours
- **sessions:** the last 30 days (workouts, sleep and mindfulness)
- **routes:** the latest 3 workouts of the last 30 days; this also needs the workouts group

Every answer carries a status. The bridge says in words what is wrong, and shows the status under **Technical details**. `sharing_off` means the switch in OpenVitals is off. `background_read_missing` means OpenVitals may not read Health Connect while it is closed, so only its own data comes through. `partial` means some reads failed, but the rows that came back are right.

## OpenVitals builds

Each OpenVitals build names its permissions and its provider after its own application id: `tech.mmarca.openvitals`, `.debug` or `.ci`. The bridge asks for all three and reads from whichever is installed; with more than one, it lets you choose. The sharing API is in OpenVitals' nightly builds, and in its releases from 2.18.0. Sending a workout to a service also needs that OpenVitals, since it writes the workout's file.

Install OpenVitals before the bridge. Android may not offer a permission that another app defined after the bridge was installed; reinstall the bridge if a group never shows a dialog.

## Developers

The bridge reads OpenVitals' content provider with the names in `openvitals/OpenVitalsApi.kt`, copied from `sharing/contract/DataSharingContract.kt` in the [OpenVitals repository](https://github.com/Hale-MTU/OpenVitals); the two are kept in step. Build instructions are in the [README](https://github.com/Hale-MTU/OpenBridge#build).

## Help and source

- Source and issues: [github.com/Hale-MTU/OpenBridge](https://github.com/Hale-MTU/OpenBridge)
- Community chat: [Zulip](https://openvitals.zulipchat.com/)
- License: AGPL-3.0-or-later
