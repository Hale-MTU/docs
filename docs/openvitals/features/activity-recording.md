# Recording Of Activity

> **Status:** Current implemented behavior.
> **Audience:** Users and contributors.
> **Implementation:** `features/manualentry/activity`, `features/manualentry/activity/recording`, `features/activity`.
> **Navigation:** `Screen.ActivityEntry`, `Screen.ActivityEntryEdit`, `ManualEntryWidgetId.ACTIVITY`.
> **Related:** [Feature map](feature-map.md), [Activity and training plans](activity-training-plans.md), [Sensors](ble-sensors.md).

OpenVitals can record activities locally, review the result, and then save the activity to Health Connect.

## GPS Activity

GPS recording is for route-backed activities such as walking, running, or cycling. The recording flow can track location points, distance, elevation, moving time, pauses, and route preview data. When the activity is finished, the user reviews the draft before saving it to Health Connect.

The recording flow supports:

- Start, pause, resume, finish, and discard.
- A persistent recording notification, with Pause, Resume and a plan's buttons. Since 2.23.0 it no longer offers Discard, which worked from the lock screen and past the app lock; a recording is discarded in the app, after Finish.
- A private lock screen, since 2.24.0: when Android hides sensitive content there, the notification shows only the app's name and Recording or Paused.
- A notification permission asked before a recording on the phone starts (since 2.23.0, from the dashboard too). After a refusal, a Notification settings button opens the app's settings. Record without GPS starts at the physical activity grant, without GPS.
- A configurable recording dashboard.
- Focus mode for a cleaner in-recording view.
- A high-contrast outdoor mode for better readability in bright conditions.
- Keep-screen-on support when enabled.
- Offline route maps when map packs have been imported.
- Post-activity speed, cadence and power charts when compatible samples are available.

### Auto-Idle

Settings, Activities, Activity recording, **Auto-idle** says what standing still does. Since 2.24.0 there are three choices:

- **Off** keeps counting time while you stand still.
- **Moving time**, the default, leaves the time after the idle timeout out of the moving time, without pausing the recording. This is what auto-idle did before.
- **Auto-pause and resume** pauses a new GPS walk, run or ride after the idle timeout, and resumes it when GPS shows you moving again. Other GPS workouts, such as hikes, and workouts with an interval goal count moving time instead.

A stop adds no distance: the resume starts a new segment of the route, at the first point that showed the movement. Weak GPS never pauses or resumes a recording, so with a poor signal it goes on as with **Moving time**. While it is paused, **Stay paused** waits for you to resume it yourself, and **Resume** always works. GPS stays on during the pause, to notice you moving.

With auto-pause on, **Finish after a long stop** can end a workout you forgot to finish, after 10, 30 or 60 minutes. It is off by default. When a pause it made has lasted that long and GPS still shows you within about 100 m of where you stopped, the workout ends as of the moment you stopped, without the sensor readings of the pause. It is not saved yet: the phone vibrates, and a notification opens the review. Weak or missing GPS never finishes a workout, and neither does a pause you chose yourself.

### Export Each New Recording

Since 2.24.0, Settings, Activities, **Export new recordings** saves a file each time you save a workout recorded on this phone. Pick a folder and a format; it is off until you do. The formats are those of the [export in Activities](route-file-import.md#many-workouts-at-once), and one with the route skips a workout that has none.

- The file is written right after the save, so what a watch or another app syncs later is not in it.
- Workouts typed in, imported, edited or recorded on a watch are not exported.
- A failed export is not tried again. The card says what came of the last one, and the workout can still be exported from its details.
- The files are not encrypted: anyone who can open the folder can read them.

### What A GPS Activity Stores

Since 2.21.0, besides the session and its route, a GPS activity stores what other apps chart a workout over time with:

- Its distance a minute at a time: one record a minute, each holding what the route covered in that minute, adding up to the distance saved. Without a route the distance is one record for the session.
- Its speed along the route, a sample a second, with zero where you stood still. A gap of more than 10 seconds between fixes is read as a stop, as auto-idle reads it. This is written only when no sensor measured speed, and only with the Health Connect permission to write speed; without it the activity is saved without the speed.

Health Sync builds the activity it sends to Intervals.icu from these. With one distance record for the whole session and no speed, it put the whole distance in the first minute, so Intervals.icu showed a speed spike, then zero, and about one minute of moving time ([#444](https://github.com/Hale-MTU/OpenVitals/issues/444)). Activities saved before 2.21.0 keep their old records. A route file imported since then is stored the same way; see [GPX/KML/KMZ route import](route-file-import.md#saved-data).

## A Goal For The Recording

Since 2.21.0 the setup screen offers a **Goal** before you start, outside a training plan run, a heart-rate recovery test or a recording on the watch:

- **Zone:** staying in heart rate zone 2 or 3;
- **Time:** moving time, in steps of 5 minutes;
- **Distance**, with GPS, by the kilometre;
- **Pace**, with GPS: a distance in a time;
- **Calories:** kcal above rest, in steps of 50, where the [body profile](settings-and-preferences.md) has a weight;
- **Intervals:** the seconds of the hard and the easy part, in steps of 5 seconds since 2.24.0, and the rounds;
- **Pace range**, with GPS, since 2.24.0: a fastest and a slowest pace, in minutes per kilometre or mile.

Since 2.22.0 the kinds are one row, as on the watch, with none picked ([#457](https://github.com/Hale-MTU/OpenVitals/pull/457)). Pick one and set its numbers below with the steppers; hold a stepper down to move faster, and tap the kind again to clear the goal. A kind keeps what it was last set to while the setup is open. In 2.21.0 the goals were a fixed list.

A kind that is not offered, such as a distance when GPS is switched off, gives no goal, and is picked again once it is back. A start that fails keeps the goal for the next try.

While recording, the screen shows how much of the goal is done, an interval's part (hard or easy) and the time left in it, and how far a pace goal is ahead of its plan or behind it. The phone tells you as it goes:

- when the goal is reached, a vibration and, with voice announcements on, a spoken "Goal reached";
- two pulses as a hard part begins, one long pulse as an easy part does;
- three short pulses after 15 seconds above the zone, or one long pulse after 15 seconds below it, once until the heart rate is back inside;
- one vibration after ten seconds outside a pace range and, with voice announcements on, a spoken "Slow down" or "Speed up", once until the pace is back in the range or crosses it. A pause or weak GPS starts the ten seconds again.

Intervals run on the time since the start less your own pauses, so an easy part goes on while you stand still. A distance in a time is reached only if the distance came within the time. The energy so far is worked out the way the saved workout's estimate is, from the heart rate the sensors recorded, the distance and the profile. A recording restored after Android stopped the app keeps its goal, the energy so far and the moment the goal was reached.

The zones are the ones the workout's detail uses: your own limits when set, else zones worked out from your maximum and resting heart rate; see [Heart rate zones](activity-metrics.md#heart-rate-zones).

The saved workout's notes end with the goal in the words OpenWatch's watch uses, such as "Goal 30 min, reached" or "not reached", so both devices name a goal alike, and the workout's detail shows it as a card. A zone goal's note has no verdict ("Goal stay in zone 2"): the detail shows the share of the time in the zone instead.

## Elevation Gain

GPS altitude is noisy, and adding up every small rise between points inflates elevation gain badly. OpenVitals smooths the route and requires a real change before it counts, so the gain matches the climbing that actually happened.

How big a change has to be depends on how sure the phone is of each fix. Indoors, under trees, or beside tall buildings the altitude can be tens of meters off while the position still looks usable, so a point needs a change at least as large as its own altitude error, and a fix less certain than 20 m does not count towards the climb at all. Routes without altitude accuracy, such as imported GPX files, keep the fixed threshold.

The barometer is preferred when the phone has one. A reading outside the range of real air pressure, or one implying a jump of more than 50 m between two readings, is treated as a sensor fault and adds nothing.

The climb shown for each split, on the recording screen and in a saved activity's splits, comes from the same filtered route, so the splits add up to the total. A climb is counted a few seconds after it happens, so a split boundary in the middle of a climb can move a few meters of it into the next split.

## Repetition Activity

Repetition-oriented flows support activities such as strength training, push-ups, pull-ups, rope skipping, treadmill steps, and similar workouts where counts, sets, or repetition stats matter more than a GPS route.

Depending on the activity and available sensors, OpenVitals can show repetition counts, set details, rest timing, heart-rate context, and review data before saving.

## Guided Heart-Rate Recovery Test

With a live heart rate from a [strap or a watch](ble-sensors.md), a timed recording can run as a guided heart-rate recovery test:

1. Warm up, for a configurable time that defaults to three minutes.
2. Go hard, until an optional target heart rate is reached or the effort is ended by hand.
3. Stop, and stay still while the app measures how quickly the heart rate falls.

Each phase change is announced with a bell, a spoken cue, and a vibration. The cues are part of the protocol, so they are not optional.

The moment the effort stopped is saved to Health Connect as a rest segment running to the end of the session, which is how the measurement is found again later. That mark is not kept in the crash-recovery draft: the heart-rate samples exist only in memory, so a recording restored after a crash comes back as an ordinary one rather than claiming a measurement with no data behind it.

## Voice announcements

Settings, Activities, Voice announcements has OpenVitals speak while it records: a progress summary at a chosen time or distance (time, distance, average speed and the current lap), when auto-idle starts and when recording resumes, and a summary when you mark a lap. Workout-plan cues and the heart rate recovery test speak through the same voice. It uses the phone's text-to-speech engine, in the app's language, and lowers other audio while it speaks. Announcements were silent from 2.5.0 until 2.20.1, as the app could not see the engine.

Since 2.20.1, **Test voice** says a sample announcement the way a recording would, then says what came of it:

- spoken: if nothing was heard, check the volume and where the sound goes;
- spoken, but the media volume is off, which is where these announcements play;
- no text-to-speech engine answered;
- the engine has no voice for the app's language;
- the engine did not speak.

For the last three, **Text-to-speech settings** opens Android's settings, where an engine or a voice can be added. The test works whether voice announcements are on or not.

## Sensor Support

A recording can take heart rate, cycling cadence, cycling speed, cycling power and foot pod readings. A wheel speed sensor gives a ride its distance without GPS; see [Bike sensors](ble-sensors.md#bike-sensors). Since 2.24.0 the sensors pair in [OpenWatch](../../openwatch/index.md) and OpenVitals needs no Bluetooth permission for them; up to 2.23.0 they paired in OpenVitals. See [Sensors](ble-sensors.md).
