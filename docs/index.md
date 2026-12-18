---
title: Home
---

# Hale docs

Documentation for the three apps published by [Hale MTÜ](https://hale.ngo), a non-profit association: free, open-source health apps for Android with no accounts, no ads and no cloud.

<div class="quick-grid" markdown="1">

<div markdown="1">
### [OpenVitals](openvitals/index.md)

The dashboard. Reads your Health Connect records and turns them into a daily view; imports, records and logs, all on the phone.

- [Install](openvitals/app/install.md)
- [Getting started](openvitals/app/getting-started.md)
- [Features](openvitals/features/health-connect-metrics-dashboard.md)
- [Privacy](openvitals/app/privacy.md)
</div>

<div markdown="1">
### [OpenWatch](openwatch/index.md)

The devices. Pairs Garmin, Wear OS and Huawei watches and bands, a Xiaomi scale and Omron blood pressure monitors over Bluetooth and copies what they record into Health Connect.

- [Install](openwatch/install.md)
- [Watches](openwatch/watches.md)
- [Xiaomi S400 scale](openwatch/scale.md)
- [Connected apps](openwatch/connected-apps.md)
- [Privacy](openwatch/privacy.md)
</div>

<div markdown="1">
### [OpenBridge](openbridge/index.md)

The way out. An optional app that passes the data OpenVitals shares on to online services. Early stage.

- [How it gets data](openbridge/index.md#how-it-gets-data)
- [OpenVitals builds](openbridge/index.md#openvitals-builds)
</div>

</div>

OpenVitals and OpenWatch talk to each other on the phone through [OpenLink](openlink/index.md): the body profile, the paired watches and a watch's live heart rate, with no network. [Architecture](architecture.md) shows how the pieces fit together and where your data goes.

## Help and source

- Questions and bug reports: [OpenVitals](https://github.com/Hale-MTU/OpenVitals/issues), [OpenWatch](https://github.com/Hale-MTU/OpenWatch/issues), [OpenBridge](https://github.com/Hale-MTU/OpenBridge/issues), [these docs](https://github.com/Hale-MTU/docs/issues)
- Community chat: [Zulip](https://openvitals.zulipchat.com/)
- Translations: [Codeberg Translate](https://translate.codeberg.org/projects/openvitals/mobile-app/)
- Everything else: [hale.ngo](https://hale.ngo) and hello@hale.ngo
