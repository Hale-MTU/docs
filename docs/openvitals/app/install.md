# Install

OpenVitals is an Android app that uses Health Connect as the source of truth for health and fitness records.

## Channels

| Channel | Use When |
| --- | --- |
| [Google Play](https://play.google.com/store/apps/details?id=tech.mmarca.openvitals) | You want the normal Android install and update path. |
| [F-Droid](https://f-droid.org/en/packages/tech.mmarca.openvitals/) | You want updates from the main F-Droid repository, which builds the app from source. A release arrives there later than on the other channels. |
| F-Droid (Hale's repository) | You want updates in an F-Droid client: add `https://hale.ngo/fdroid/repo`, with the fingerprint and QR code at [hale.ngo/fdroid](https://hale.ngo/fdroid/). It holds the same signed APK as the GitHub release, within an hour of it. |
| [GitHub releases](https://github.com/Hale-MTU/OpenVitals/releases) | You want signed APKs published by the project. |
| Nightly | You want the newest build: the [`nightly` prerelease](https://github.com/Hale-MTU/OpenVitals/releases/tag/nightly) on GitHub, or Hale's nightly F-Droid repository, `https://hale.ngo/fdroid/nightly/repo`. |
| Source build | You want to inspect or build the app; see [Build from source](../developers/build.md). |

## Requirements

- Android only.
- `minSdk` 26.
- `targetSdk` 36.
- Health Connect required for health data access.

## Health Connect

Android 14 and newer include Health Connect as part of the system.

Android 13 and older normally need the separate Health Connect app installed before OpenVitals can read health records.

Health Connect is not supported in Android work profiles, so OpenVitals cannot read Health Connect data from a work profile.

## After Installing

1. Open OpenVitals.
2. Complete onboarding.
3. Grant the Health Connect read permissions you want OpenVitals to use.
4. Grant cycle permissions only if you explicitly want cycle data shown.
5. Use Add entry, imports, or recording only when you want OpenVitals to write records back to Health Connect.

See [Getting started](getting-started.md) for the first-run flow.
