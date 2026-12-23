# Sensors

> **Status:** Current behavior. From OpenVitals 2.24.0, and in nightly builds before it, sensors pair in OpenWatch; see [Up to 2.23.0](#up-to-2230) for the releases before.
> **Audience:** Users and contributors.
> **Implementation:** `openwatch/OpenWatchSensors`, `openwatch/OpenWatchLink`, `features/manualentry/activity/recording`.
> **Navigation:** `Screen.ActivityEntry`.
> **Related:** [Feature map](feature-map.md), [Recording of activity](activity-recording.md), [Smartwatches](smartwatches.md), [Standard Bluetooth devices in OpenWatch](../../openwatch/standard-devices.md), [Permissions](../app/permissions.md).

This page covers sensors that stream while you record: a heart rate strap, a bike's speed, cadence and power sensors, a running foot pod, a watch. OpenVitals connects to none of them itself. They pair in [OpenWatch](../../openwatch/index.md), and a recording in OpenVitals takes their readings from it on the phone, over [OpenLink](../../openlink/index.md).

## Set Up A Sensor

1. Install [OpenWatch](../../openwatch/install.md). A bike's sensors and a foot pod need a release after 0.11.2, or a nightly build.
2. Wake the sensor, and add it in OpenWatch; see [Pair a device](../../openwatch/standard-devices.md#pair-a-device).
3. In OpenVitals, open the setup screen of an activity. Its sensor card shows what is connected before you start.

An OpenVitals that had sensors of its own says once, after the update, that they moved to OpenWatch, and deletes its old list. Add them again in OpenWatch.

## What A Recording Reads

- **Every workout:** heart rate.
- **A ride:** power, crank cadence, wheel speed and the distance the wheel turns.
- **A workout on foot:** speed and steps a minute from a foot pod, or the cadence of a Huawei band that shows the workout.

OpenWatch follows only the devices whose readings fit the workout, so a run leaves a power meter alone.

### Bike Sensors

Any ride, including one on a stationary bike or with GPS off, can show cadence, speed, distance, average speed, average moving speed, and max speed from bike sensors.

A wheel speed sensor measures distance from wheel turns. Only turns made while recording count, so pauses are left out, and a sensor that drops and comes back loses only what it measured while it was away.

Once the sensor reports, its distance and top speed are used instead of the GPS ones: on the recording screen, in the notification, in voice announcements, and in the saved workout. GPS still draws the route. A ride without a route fills the review form with the sensor distance.

Distance comes from the wheel's circumference, which you set on the sensor's screen in OpenWatch. It is 2100 mm unless you type another, and takes any whole number from 500 to 3000 mm.

## When Several Devices Measure The Same Thing

- **Heart rate:** a chest strap comes first, then a watch or band that streams as it measures, then AirPods or Beats through LibrePods, whose readings arrive about every ten seconds.
- **Everything else:** the device that sent a figure first keeps it while its readings stay fresh.

A figure that is not renewed within 10 seconds (25 for the earbuds) leaves the screen, and its source shows as reconnecting, so an old reading never passes for a live one.

## What Is Saved

Power, cadence, speed and a foot pod's steps cadence are written to Health Connect with the workout when you save it.

A strap's heart rate and the earbuds' are in Health Connect already: OpenWatch writes the strap's a minute at a time, and LibrePods writes the earbuds'. OpenVitals shows them and counts them in the workout's figures, but does not write them again.

## Privacy

The readings come from OpenWatch only while a recording runs or its setup screen is open. They stay in memory until you save or discard the recording, and reach Health Connect only when you save. OpenVitals needs no Bluetooth permission for them.

## Up To 2.23.0

OpenVitals 2.23.0 and earlier connect to Bluetooth LE sensors themselves: heart rate straps, cycling cadence, speed and power sensors, and foot pods. They are added under Settings, Sensors & devices, where the wheel's circumference is set too, and need Android's Nearby devices permission. A strap added there wins over the heart rate OpenWatch streams.
