# Activity Metrics

> **Status:** Current implemented behavior.
> **Audience:** Users and contributors.
> **Implementation:** `features/activity`, `data/repository/ActivityRepository.kt`.
> **Navigation:** `Screen.Metric`; widgets `STEPS`, `DISTANCE`, `CALORIES_OUT`, `ACTIVE_CALORIES`, `FLOORS`, `ELEVATION`, `WHEELCHAIR_PUSHES`.
> **Related:** [Feature map](feature-map.md), [Statistics](statistics.md), [Recording of activity](activity-recording.md).

The activity feature owns period-based detail screens for movement metrics and workout sessions. It is separate from activity recording: recording and manual activity entry create records, while these screens read and explain existing Health Connect data.

## Implemented Metrics

Activity metric detail screens currently cover:

- Steps.
- Distance.
- Calories burned.
- Active calories.
- Floors.
- Elevation.
- Wheelchair pushes.

The workout/session area also covers activity lists, activity detail, route preview/export, heart-rate charts for workouts, activity summaries, and cardio-load context.

Since 2.21.0 a workout recorded or imported with a route stores its distance a minute at a time and, when no sensor measured speed, its speed along the route, with zero at a stop, so an app such as Health Sync passes a true moving time on to Intervals.icu; see [What a GPS activity stores](activity-recording.md#what-a-gps-activity-stores). Every record of a FIT export now carries the distance so far, which Golden Cheetah needs; see [Export](route-file-import.md#export).

## Explore A Route

From 2.24.0, and in nightly builds before it, a saved workout's route card has **Explore route**. Drag along the chart to see the matching point on the map, with the time and the distance along the route. The chart draws the elevation when at least half of the points have one, else the recorded speed, else the distance alone. The time is moving time, so a pause takes none of the chart, and a break in the route adds no distance. It works without an offline map.

## Workout Distance

A workout's distance is the sum of the Health Connect distance records inside the session. When there are none, the route's length fills in.

Some apps save a GPS route but a distance estimated from steps, which can be half the real one. The **Distance from GPS routes** setting under Activities, off by default, makes a workout with a route take the route's length instead. Pace, speed, splits, the activity statistics, exports and the PDF report follow it. Workouts without a route keep their recorded distance.

Routes written by other apps are readable only with the Exercise routes permission, which you grant in Health Connect's own settings.

Health Connect also shows another app's route only to an app that is on screen, so a workout copied by the hourly background update, or before you granted route access, comes without it. Since 2.22.2 an update made while OpenVitals is open reads those workouts again, newest first, and older workouts get their route too; a workout's screen loads again once its route has come. Up to 2.22.1 such a workout said route access was missing for good.

## Heart Rate Zones

Since 2.17.0 the activity detail shows how long a workout spent in each of five heart rate zones, on the ACSM's intensity classes (Garber et al. 2011, table 4): very light, light, moderate, vigorous and near-maximal.

- With a resting heart rate, the zones are shares of the heart rate reserve, the span from resting to maximum: light from 30 %, moderate from 40 %, vigorous from 60 %, near-maximal from 90 %. The resting rate is the one in the [body profile](settings-and-preferences.md). Since 2.20.0, when you have not entered one, it is the resting heart rate measured on the workout's day; up to 2.19.0 a measured one did not move the zones.
- Without either, they are shares of the maximum heart rate: light from 57 %, moderate from 64 %, vigorous from 77 %, near-maximal from 96 %.
- The maximum is the one you entered, else the highest reading of the year up to the workout when it is believable against the day's resting rate, else an age estimate (Gulati for women, Tanaka otherwise).
- Limits you set yourself in the [Body Energy](body-energy.md) calibration win over all of this.

The card names its basis: the maximum it used, or your own limits. A reading counts until the next one only when the two are at most five minutes apart, the same limit cardio load, intensity minutes and the calorie estimate use; the last reading counts for no time. OpenWatch places zones by the same rules, so one heart rate lands in the same zone in both apps. Since 2.21.0 a zone goal set before a [phone recording](activity-recording.md#a-goal-for-the-recording) uses the same zones.

## A Workout's Detail

Since 2.21.0 a workout's detail opens on its headline figures as tiles: the distance, a pace for a run or a walk and a speed for a ride, the mean heart rate, and the energy. The full metrics are a grid of three further down; since 2.22.0 that grid and the session details are folded, and a tap on the title opens them. The activity list's rows carry the same figures under the date, in your units.

- **Training figures**, since 2.22.0 ([#460](https://github.com/Hale-MTU/OpenVitals/pull/460)), shows what a watch adds to the headline figures. The VO2 max is the reading closest to the workout's end, up to 30 minutes after it. The rest is read from the sentences [OpenWatch](../../openwatch/index.md) writes into the workout's notes: highest heart rate, training load (TRIMP), estimated power, stride length, the fastest kilometre, the second half against the first, decoupling and sweat loss. A figure the notes lack is left out, and the decoupling is shown only when the two halves were run at about the same pace. Units follow your settings.
- **Against your usual** compares the workout with the mean of up to eight earlier workouts of its type from the 90 days before it whose size, the distance or else the duration, is within 70 to 140 % of its own. With fewer than three there is no card. It loads a moment after the screen opens. A higher speed counts as better. A heart rate is judged only against the speed: lower at no lower speed is better, higher at no higher speed is worse, and anything else is left unjudged. A change under 2 % reads "as usual".
- **What this workout says** lists up to five plain observations from the workout's own data, each with something to try: how the second half was paced against the first, how far the heart rate drifted at the same pace, the fastest stretch or an uneven pace, the time in the easy, middle and hard zones, a step rate under 160 a minute on a run, a left/right impact difference over 5 % from the [running dynamics](running-dynamics.md), and the comparison with your usual (faster at no higher heart rate, or slower at a higher one). The pacing ones need a run with four or more whole splits of like length, so an interval session's laps give none, and the heart rate drift is shown only where the two halves' pace is within 3 %. The thresholds are OpenVitals' own choices. A single workout says little; look for what repeats over weeks.
- **Goal** shows a goal written in the workout's notes, as OpenWatch's watch and the phone's [recording](activity-recording.md#a-goal-for-the-recording) write it ("Goal 30 min, reached"), as Reached or Not reached. A zone goal shows the share of the time spent in that zone instead.
- **Splits** read pace first, with the fastest split highlighted and its bar the longest, and each split's time, heart rate and climb. Laps recorded by the device are the splits' rows, so they are no longer repeated in a separate laps card.

The activity type statistics show each type's share of the period's time and, with four or more workouts of a type that have a speed, whether the later half of them was faster or slower than the earlier half.

## Running Dynamics

Since 2.20.0 a run recorded with OpenWatch's Wear OS watch app shows a **Running dynamics** card on its detail. OpenWatch works the figures out from the watch's motion sensors after the run, and OpenVitals reads them from OpenWatch on the phone. The card shows:

- cadence;
- step time variability;
- ground contact and flight time, both estimates made at the wrist;
- impact at the wrist;
- arm swing and forearm angle;
- impact balance and contact balance, left and right. The balance also reflects the arm the watch is worn on.

Once there are three earlier runs with running dynamics in the last 90 days, each figure stands beside the mean of those runs (Ø); until then the card says the mean appears after three runs.

Since 2.22.0 the card is a line per figure, and a tap on a line opens it as a chart over the run, a point a minute, with the run's average as a dashed line and a few words on what the figure says. In 2.21.0 the charts were cards of their own under it. A minute the watch left out, such as a walk break or a stop, breaks the line instead of being bridged. The average is the card's figure. Health Connect's own step cadence chart is left out, since the card has the cadence, unless the dynamics cover less than half of the run's minutes. [Running dynamics](running-dynamics.md) says what each figure is, what research says about it, and how to use it in training.

This needs [OpenWatch](smartwatches.md#with-openwatch-installed) 0.7.0 or later, allowing OpenVitals to read your runs' dynamics; Settings, OpenWatch lists it with the rest of what OpenWatch allows. Health Connect has no record type for these figures, so OpenVitals reads the last 90 days of them from OpenWatch and keeps them on the phone; see [Privacy](../app/privacy.md#openwatch-on-the-same-phone).

## Calorie Estimates

A workout that measured no calories gets an estimate when it is entered by hand, recorded, or imported from a FIT or route file or in bulk. Since 2.17.0 it is worked out in this order:

1. **From the heart rate**, by Keytel et al. 2005, while the workout's mean heart rate lies between 57 and 90 % of your maximum and the body profile has a birth year. Each reading is weighted by the time it covers, and a gap over five minutes counts for nothing.
2. **From the distance**, for a walk or run at a pace ACSM's metabolic equations cover (walking at 50 to 100 m/min, running above 134 m/min): about 0.49 and 0.98 kcal per kg per km.
3. **From the activity's MET** in the 2024 Adult Compendium (Herrmann et al. 2024). An activity the Compendium does not cover gets no estimate.

The resting share for the same time is taken off: your Mifflin-St Jeor rate when the body profile has weight, height and birth year, else 1 MET. Without a sex in the profile, Keytel and Mifflin-St Jeor take the mean of the men's and women's equations.

Every estimate needs a weight in the body profile. Up to 2.16.0 a missing weight was taken as 70 kg; now there is no estimate, and the activity entry form names the body profile fields it misses. The maximum heart rate is the one every OpenVitals estimate uses: the one you entered, else the highest reading of the year before, else the age estimate. OpenWatch uses the same calculation for the workouts it writes, so the two apps give the same number for the same workout.

## Detail Pattern

Activity metric screens follow the shared period-detail model:

- Day, week, month, and year ranges.
- Selected anchor date.
- Previous/next period navigation.
- Calendar selection.
- Pull to refresh.
- Period charts and selected-day entry views where available.
- In the month view, a goal ring on each day, filled by the day's share of the daily goal and full on or past it. Workouts, hydration, mindfulness, and sleep show it too; nutrition does not yet.
- Statistics, comparisons, baselines, confidence, and source context.
- Reorderable metric detail sections.

The movement metrics share one metric screen configured per metric, which carries each metric's title, accent, required Health Connect permission, and value extraction. Calories, active calories and BMR render the calories aggregate instead.

Screen state lives in an activity `ViewModel` loading through `ActivityRepository`. Period selection is **not** owned by the view model — the shared metric-detail scaffold owns it and hands a selection down. New activity metric work should keep metric-specific charts and rows in `features/activity` and use the shared scaffold instead of adding a new screen shell.

## One Workout, Two Writers

Health Connect does not merge workouts. Two watches worn on one walk, or a watch and its vendor app, each file their own session, and the activity statistics would add both. OpenVitals folds such sessions into one before anything counts them: two sessions whose spans overlap by at least 85 percent and whose starts and ends lie within 15 minutes of each other are the same workout, and the one carrying more (a route, a distance, a heart rate, an OpenVitals entry over another app's) is kept. Since 2.15.2, two different apps may call the same outing different things, a walk on one wrist and a hike on the other, so between sources the exercise type is not compared. Within one source two overlapping sessions of different types are two deliberate records and are both kept.

Steps and distance through the day are not touched by this: Health Connect itself keeps one app's data where several apps overlap, in the order its Data sources and priority setting lists them. That order ranks apps, not devices, so two devices syncing through the same app still add up there.

## Related Features

- [`activity-recording.md`](activity-recording.md): GPS/repetition recording before saving to Health Connect.
- [`activity-training-plans.md`](activity-training-plans.md): planned workouts and activity setup defaults.
- [`route-file-import.md`](route-file-import.md): GPX/KML/KMZ route import review.
- [`fit-files-import.md`](fit-files-import.md): FIT activity, course, and workout import from Settings Data Importers.
- [`offline-maps-support.md`](offline-maps-support.md): local map packs for route display.
- [`non-health-connect-metrics-dashboard.md`](non-health-connect-metrics-dashboard.md): cardio load and other derived activity context.
