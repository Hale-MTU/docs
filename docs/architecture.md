# Architecture

Hale publishes three apps and the link between two of them. They are built around one rule: **your health data stays on the phone, and leaves it only through something you start yourself.**

```mermaid
flowchart TB
  subgraph devices["Your devices"]
    garmin["Garmin watch"]
    huawei["Huawei or Honor<br/>band or watch"]
    wear["Wear OS watch<br/>(OpenWatch watch app)"]
    scale["Xiaomi S400 scale"]
    ble["Omron monitors and standard<br/>Bluetooth devices"]
  end

  subgraph offline["On the phone, no internet"]
    ow["OpenWatch"]
    hc[("Health Connect")]
    ov["OpenVitals"]
  end

  subgraph online["On the phone, with internet"]
    ob["OpenBridge"]
  end

  subgraph outside["Outside the phone"]
    maps(["Map and satellite<br/>data servers"])
    net(["Online services"])
    llm(["LLMs"])
    apps(["Third-party apps"])
  end

  garmin -- "Bluetooth" --> ow
  huawei -- "Bluetooth" --> ow
  wear -- "Bluetooth" --> ow
  scale -- "Bluetooth broadcast" --> ow
  ble -- "Bluetooth" --> ow
  ow -- "writes records" --> hc
  hc -- "reads records" --> ov
  ov -- "writes what you log,<br/>record and import" --> hc
  ow <-- "OpenLink: profile, devices,<br/>live readings" --> ov
  ov -- "sharing, off by default" --> ob
  maps -- "downloads you start" --> ob
  ob -- "offline maps,<br/>elevation tiles" --> ov
  ob -. "satellite data<br/>(experimental)" .-> ow
  ob -. "only when you ask<br/>(planned)" .-> net
  ob -.-> llm
  ob -.-> apps
```

Solid lines work in the released apps. Dashed lines are being built: see [Status](#status).

## Offline By Default

OpenWatch and OpenVitals declare **no internet permission**, and their manifests strip it from every library they include, so Android itself stops them from reaching the network. That is a property of the installed app anyone can check, not a promise in a policy.

OpenBridge is the only app with internet access. It is separate and optional: without it, none of the apps can send anything anywhere.

## The Pieces

### Health Connect

Android's on-device store for health records, and the hub everything else meets at. Each app asks for each record type separately (read steps, write weight, and so on), and you grant or revoke each one in Health Connect's settings. Every record remembers which app wrote it, and only that app can change or delete it. Records stay in Health Connect when an app is uninstalled.

### OpenWatch, the devices

[OpenWatch](openwatch/index.md) talks to the hardware and writes what it records to Health Connect:

- a **Garmin watch** over Garmin's own Bluetooth protocol: activities with their routes, sleep, steps, heart rate, HRV, SpO2, VO2 max and more;
- a **Huawei or Honor band or watch** over Huawei's own Bluetooth protocol: the day's steps and heart rate, sleep with its stages, blood oxygen, HRV and workouts with their routes;
- a **Wear OS watch** through the OpenWatch watch app, over Bluetooth: heart rate, steps, floors, an estimated night of sleep, and workouts;
- a **Xiaomi S400 scale**, by listening for the weigh-in it broadcasts and decoding it with the key from your Xiaomi account;
- **Omron blood pressure monitors**, over Omron's own protocol;
- **[standard Bluetooth devices](openwatch/standard-devices.md)**: heart rate straps, scales, blood pressure monitors and glucose meters.

It also reads back the heart rate that AirPods give Health Connect through LibrePods, so a recording can use it. What Health Connect has no record type for (a Garmin's stress, Body Battery, sleep score) stays in OpenWatch's own storage on the phone.

### OpenVitals, the dashboard

[OpenVitals](openvitals/index.md) reads your Health Connect records, from OpenWatch and any other app, and turns them into a daily view: metrics, sleep, readiness, trends. It writes to Health Connect only through something you start: an entry you save, an activity you record, an import you run. It can also sync with a second phone you pair over Bluetooth.

### OpenLink, between the two

[OpenLink](openlink/index.md) carries what Health Connect has no place for, inside the phone: the body profile both apps need, the state of your watches for OpenVitals' dashboard tile, a watch's live readings while OpenVitals records an activity, a run's dynamics, the ECGs you recorded on a watch, and the elevation tiles you imported. What Health Connect can hold goes through Health Connect instead. OpenWatch decides what each app may do, on its [Connected apps](openwatch/connected-apps.md) screen.

### OpenBridge, the way out

[OpenBridge](openbridge/index.md) is the one app that can reach the internet, so that the others never need to. It reads the data OpenVitals chooses to share, group by group and only once you switch sharing on, and is meant to pass it on to the services you pick: online services, language models, other apps.

It works the other way too. It [downloads maps](openbridge/maps.md) and elevation tiles and hands them to OpenVitals and, since 0.3.0, fetches [satellite data](openbridge/satellites.md) for a Huawei watch paired in OpenWatch.

## How Data Moves

| From | To | Over | Who decides |
| --- | --- | --- | --- |
| Watch, scale, monitor or sensor | OpenWatch | Bluetooth | You, by pairing the device |
| OpenWatch | Health Connect | Android's Health Connect API | You, per record type, in Health Connect |
| Health Connect | OpenVitals | Android's Health Connect API | You, per record type, in Health Connect |
| OpenVitals | Health Connect | Android's Health Connect API | You, by saving, recording or importing |
| OpenWatch | OpenVitals, and back | OpenLink, inside the phone | OpenWatch's Connected apps screen |
| OpenVitals | OpenBridge | A sharing interface, inside the phone | You: off by default, Android's permission per group |
| OpenBridge | The internet | The network | You, per service, when you ask |
| Map servers | OpenBridge, then OpenVitals | The network, then inside the phone | You, by downloading a region and importing it |
| Satellite data servers | OpenBridge, then OpenWatch | The network, then inside the phone | You: off by default, a switch in each app |

## Status

- **Working:** OpenWatch, OpenVitals, Health Connect between them, OpenLink, and [maps for OpenVitals](openbridge/maps.md) through OpenBridge since 0.2.0.
- **Early stage:** the sharing interface from OpenVitals to OpenBridge, in OpenVitals since 2.18.0. [OpenBridge](openbridge/index.md) 0.3.0 reads what OpenVitals shares and sends nothing yet.
- **Experimental:** [satellite data](openbridge/satellites.md) for Huawei watches, from OpenBridge since 0.3.0 through OpenWatch's nightly builds and its releases after 0.11.2.
- **Planned:** more of OpenBridge's connections to online services, language models and other apps. The first, [VertMatch](openbridge/vertmatch.md), is built and off until VertMatch approves OpenBridge.

The source of each piece: [OpenVitals](https://github.com/Hale-MTU/OpenVitals), [OpenWatch](https://github.com/Hale-MTU/OpenWatch), [OpenLink](https://github.com/Hale-MTU/OpenLink), [OpenBridge](https://github.com/Hale-MTU/OpenBridge).
