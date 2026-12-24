---
slug: /cost-of-running/
sidebar_label: "User guide"
description: "Installation, configuration and interpretation of Beat Cost, Grade, GAP, heart-rate kinetics, drift and energy substrates in Cost of Running."
toc_min_heading_level: 2
toc_max_heading_level: 3
---

# Cost of Running: understanding the cost of your run

**User guide for the Garmin Connect IQ data field · Version 2.0**

[Install Cost of Running from the Connect IQ Store](https://apps.garmin.com/apps/a10244aa-1158-4adb-a83d-440b3189acec)

Can your pace and heart rate tell you how economically you run? Can two very different paces on an uphill and a downhill represent the same effort? How do you tell a real change in running economy from the effects of terrain or a delayed heart-rate response? And how much of the energy you use during a run might come from fat and carbohydrate — especially when you head into the mountains?

Cost of Running (formerly HRC of Running) was built to help answer those questions. It is a Connect IQ data field that fits into your existing Garmin activity screens. The calculations run on the watch as you train, and the results can be recorded with your activity so you can explore the charts and statistics afterwards in Garmin Connect.

![Cost of Running on a Garmin watch, showing a Net Beat Cost of 408 beats per kilometre](/img/cost-of-running/net-beat-cost-watch.webp)

*Net Beat Cost displayed on the watch, in heartbeats per kilometre.*

This guide covers how to get started, what the numbers mean, how to make sense of them and which settings might be useful for your own running. You don't need a background in exercise physiology or signal processing to use the field.

## 1. Installation and your first run

### Install the data field on your watch

1. Make sure your watch is paired with your phone through Garmin Connect and is syncing correctly.
2. Open the **Connect IQ Store** app on your phone (you may need to install it separately). Search for **Cost of Running** by x12lab, or follow [this link](https://apps.garmin.com/apps/a10244aa-1158-4adb-a83d-440b3189acec).
3. If you have more than one Garmin device, check that the correct watch is selected. The store will show compatibility for that device.
4. Tap **Install**, confirm any requested permissions and wait for the installation to sync. If necessary, open Garmin Connect and sync your watch again.

Cost of Running supports both recent watches and many older Garmin models. The store listing is the best place to check current compatibility, which can also depend on your device's firmware.

If you already installed HRC of Running from the store, update your existing field. Cost of Running is its new version, not a separate app. After the update, check your data screens and settings.

### Add Cost of Running to a data screen

Installing the field does not automatically add it to your activity screens. You need to do that once for each activity profile in which you want to use it, such as Run or Trail Run.

On most Garmin watches, the steps are broadly as follows:

1. Open the watch settings and go to **Activities & Apps** (or **Activities** on some models).
2. Select your activity, for example **Run**, and open its settings.
3. Go to **Data Screens**.
4. Choose an existing screen or add a new one. You can keep your usual pace, heart-rate and distance fields and replace just one of them.
5. Edit the relevant data field and select **Connect IQ Fields → Cost of Running**.
6. Go back to save the screen.

On button-operated fēnix models, you can often access an activity's settings directly from the activity selection screen by holding MENU/UP. On touchscreen models, you may need to open the activity menu. The exact menu labels and paths vary by device and firmware version; see [Garmin's instructions for adding a Connect IQ data field](https://support.garmin.com/en-US/?faq=gyywAozBuAAGlvfzvR9VZ8) if needed.

A good starting point is a two- or three-field screen with heart rate, regular pace and Cost of Running. If you prefer a larger display, you can also dedicate a whole screen to the field. The number of Connect IQ fields you can use at once depends on the watch.

**Important:** Cost of Running is one configurable data field, not a separate field for every metric. You choose which metric it displays in its settings. All the other metrics you need can still be recorded with the activity. For example, you can choose to display Net Beat Cost or Grade, but you cannot configure two independently displayed metrics by adding the same field to two different screens.

### Open the data field settings

**On your phone (for all supported watches):**

- Connect IQ Store → **Device / My Device**.
- **My Data Fields** → **Cost of Running** → **Settings**.
- Change the settings, tap **Save** and let your watch sync.

**On compatible watches:**

- Open the settings of the activity profile to which you have added the field.
- Find **Connect IQ Settings** and select **Cost of Running**.
- Make your changes directly on the watch. The exact name and availability of this menu depend on the device.

![Cost of Running settings on a Garmin watch](/img/cost-of-running/watch-settings.png)

*On the watch, settings are organised into groups. In the Connect IQ Store phone app, they appear as a single list in the same order. Some older devices do not support on-watch settings; use the phone instead.*

For your first run, leave the defaults in place: **Display Metric — Net Beat Cost**, **Filtering — Normal**, **Orthostatic Heart Rate — Auto**, with all five recording options enabled. Before heading out, check your running heart-rate zones in Garmin and make sure you have a reliable heart-rate signal.

It's best to change settings **before starting an activity**. This tells the field which calculations and recordings will be needed and keeps the model consistent throughout the run. Changing a setting does not recalculate previously saved activities.

### Start running

Wait for a GPS fix, press Start and begin your usual run. At the start, the field may display Ready or Warmup. If you have selected Adjusted Beat Cost, you may also see Init for a while. These are normal stages of sensor and model initialisation, not a sign that the field has frozen.

When you finish, save the activity and sync it with Garmin Connect. You'll find the recorded charts, lap statistics and session summaries there. We'll return to those in section 8.

## 2. Beat Cost: why count heartbeats per kilometre?

Pace tells us how fast we're moving. Heart rate tells us how our body responds to the effort. But what if we want to compare two runs at different paces?

Cost of Running starts with a familiar observation: during steady aerobic running on level ground, the relationship between heart rate and running speed for an individual runner is approximately linear over a reasonably wide range of intensities. The faster you run, the more heartbeats per minute you need. However, not all of those beats are required for locomotion. Your heart is already beating before you take your first step.

![Schematic relationship between exercise intensity and heart rate, showing the orthostatic and resting baselines](/img/cost-of-running/heart-rate-intensity.webp)

*This is a schematic, not a universal physiological curve. The linear part does not extend indefinitely towards maximum heart rate. Its slope corresponds to Beat Cost when running speed is used as the measure of intensity, in consistent units.*

If we subtract a baseline heart rate and divide the remaining heart rate by running speed, we get a measure that is approximately independent of speed within that linear range. It describes the cost of covering a unit of distance. We call this **Net Beat Cost** (Net HRC in the previous version of the field).

The idea is simpler in practice than it may sound:

> **Net Beat Cost = (heart rate − orthostatic heart rate) × pace in minutes per kilometre.**

Suppose your standing heart rate is 60 bpm. Consider these two illustrative observations:

| | Easier run | Faster run |
|---|---:|---:|
| Pace | 5:00/km | 4:00/km |
| Heart rate | 156 bpm | 180 bpm |
| Heart rate above baseline | 96 bpm | 120 bpm |
| Net Beat Cost | **480 beats/km** | **480 beats/km** |

*If your watch uses miles, Beat Cost is expressed in beats per mile.*

Both pace and heart rate have changed, but Net Beat Cost is the same. That's why it can tell you more than a simple comparison of average heart rates.

### Net and Total: what's the difference?

**Net Beat Cost** counts only the additional heartbeats above the baseline.

**Total Beat Cost** counts all heartbeats per unit of distance, including the baseline. In the example above, Total Beat Cost is 780 and 720 beats/km respectively. As you run faster, you spend less time covering each kilometre, so fewer baseline beats accumulate over that distance. Total is available in the Garmin Connect session statistics, but is not a separate display option on the watch in v2.0.

### Is lower always better?

Under comparable conditions, a lower Net Beat Cost may indicate an improvement in cardiovascular efficiency: you need fewer additional heartbeats to cover the same distance. For example, the cost on a familiar route might have fallen from 440 to 410 beats/km.

But it is **not a direct measurement of metabolic running economy**. Heart rate also responds to temperature, hydration, fatigue, altitude, recovery, nutrition and other factors. The same runner may have a different Beat Cost from one day to the next, and there is no universal target value for every runner.

At very low speeds, when switching to walking, during rapid accelerations and near maximal effort, the assumption of a linear relationship breaks down. Compare your regular aerobic runs under similar conditions rather than trying to keep the number on the watch as low as possible.

## 3. Grade, GAP and Adjusted Beat Cost

### What is Grade, and why is it so difficult to calculate?

Grade is the local slope of the ground, expressed as a percentage. A climb of 5 metres over 100 metres of horizontal distance is a grade of approximately +5%. Downhill grades are negative.

![The Grade data field on a watch, showing an uphill grade of 5.4%](/img/cost-of-running/grade-watch.webp)

At first glance, calculating grade sounds straightforward: divide the change in elevation by the change in distance. In practice, both the starting and ending measurements have errors, and the watch's accumulated distance may update in jumps or contain gaps. Subtracting two very similar, noisy measurements can magnify the relative error in their difference. Dividing a small elevation change by a small distance increment — which the watch may even report as zero — amplifies the problem further. An almost perfectly flat section can end up looking like a succession of imaginary hills.

![Comparison of direct elevation-change/distance-change calculations and Scale Invariant Grade estimates](/img/cost-of-running/grade-estimator-en.png)

*Illustration of the spread of estimated grades: direct calculation (top) versus Scale Invariant Grade (bottom). Cost of Running compares estimates at different spatial scales to suppress such outliers. The chart has been redrawn from the original illustration, not recalculated from raw data.*

Cost of Running uses a dedicated estimator that smooths changes in elevation and distance together while trying to preserve meaningful changes in terrain. It works at spatial scales relevant to running. A tiny obstacle, such as a root or a kerb, need not produce a large pace correction, although the extra effort of negotiating it may still be reflected in the cost of running.

Grade is the local gradient, not altitude above sea level or cumulative elevation gain. When you stop, the latest estimate may remain on the display: the slope of the ground does not change just because you have stopped moving.

### Grade-Adjusted Pace (GAP) — your equivalent pace on flat ground

If you run uphill at 5:30/km, that does not necessarily mean you're working less hard than at 5:00/km on the flat. Effort depends strongly on gradient, so it is useful to express the same effort as an equivalent pace on level ground. This is known as **Grade-Adjusted Pace**, or GAP.

One well-known approach is based on the laboratory research of [Minetti and colleagues (2002)](https://pubmed.ncbi.nlm.nih.gov/12183501/), who measured the energetic cost of walking and running on different slopes. In 2017, Strava introduced a different model based on runners' real-world speed and heart-rate data. Intervals.icu initially adopted the Strava model; its community has subsequently explored alternatives, including Black + Minetti, which takes into account the effect of running speed itself on energy cost.

| Model | Physical basis | What it estimates |
|---|---|---|
| Minetti | Laboratory measurements of energy expenditure | Equivalent metabolic cost |
| Strava GAP | Real-world running and heart-rate data | Equivalent cardiovascular intensity |
| Black + Minetti | Energy cost as a function of speed and gradient | Equivalent metabolic power |
| Individual HRC model | Observations from a particular athlete | Personal cost of locomotion |

These models differ particularly strongly on descents. At a grade of −18% and an actual pace of 4:00/km, the original Minetti model gives a GAP of about 8:00/km; the published 2017 Strava model gives approximately 4:00/km. They are answering different questions: energetic cost in laboratory conditions versus typical cardiovascular effort on real-world routes.

![Equivalent-speed factors according to Minetti and selected published points from the Strava 2017 model](/img/cost-of-running/gap-models-en.png)

*The blue curve is the Minetti running-cost model. The orange points are characteristic values from the published Strava 2017 description; the dashed line is illustrative, not the full Strava algorithm. A factor of 1 means no correction.*

### What correction does Cost of Running use?

The starting point is Minetti's energetic model. For uphill running, we use the original correction. For downhill running, we apply only 25% of the correction relative to level running — not 25% of the entire cost. The intention is to bring the model closer to real-world downhill observations, as illustrated by Strava. Real descents demand braking and good technique, and may involve uneven ground; the metabolic advantage of running downhill can therefore be much smaller than the laboratory model suggests.

In the same example of a sustained −18% grade at 4:00/km, the model used by Cost of Running gives a GAP of approximately 4:34/km (an equivalent-speed factor of about 0.875). Version 2.0 uses fixed uphill and downhill correction coefficients. Section 8 explains how we can assess the suitability of these coefficients for an individual runner.

It is perfectly normal for GAP from Cost of Running, Garmin, Strava and Intervals.icu to differ. They may use different terrain models and different estimates of grade. These approaches offer different perspectives on effort rather than serving as interchangeable measurements.

### Adjusted Beat Cost — accounting for terrain and heart-rate kinetics

Net Beat Cost naturally tends to rise on climbs and fall on descents. What if we want a comparable measure of running cost that isn't dominated by the slope? This is what **Adjusted Beat Cost** is for: it estimates Beat Cost using the equivalent effort on level ground and the dynamics of your heart-rate response.

During steady running on flat ground, Adjusted Beat Cost should be close to Net Beat Cost. On hilly terrain, it helps reveal changes in cost that cannot be explained by gradient alone. It doesn't have to be a perfectly flat line: technical trails, wind, accumulating fatigue and individual running characteristics can all raise the cost of a run.

![Real mountain run showing elevation, estimated grade, actual pace and GAP](/img/cost-of-running/mountain-run.png)

*In this mountain run, the elevation profile is fairly smooth, but local gradient and actual pace vary considerably. GAP provides a different view of how the runner's equivalent effort changes across the climb.*

### Why the heart-rate response matters

You can change your running speed almost immediately, but your heart rate takes time to respond. After an acceleration it continues to rise; after slowing down it stays elevated for a while and then gradually falls. This delay is particularly noticeable during short intervals and runs over rolling terrain.

![A modelled heart-rate response to alternating intervals and recovery periods](/img/cost-of-running/hr-kinetics-workout.webp)

*The light-blue line shows the prescribed interval pace; the red line shows the modelled heart-rate response. This is a simulation of an interval workout, although real measurements often show a similar pattern.*

If you simply divide the current heart rate by speed at the end of a fast interval, you can get an implausibly high cost: speed has already fallen, but heart rate is still elevated. That does not mean your economy has suddenly deteriorated. Likewise, the first few seconds of an acceleration can give an artificially low cost.

Cost of Running models heart rate as a response that has inertia. It takes account of the recent history of equivalent effort, with different characteristic response times for increasing and decreasing effort. Adjusted Beat Cost is consequently better suited to changing intensity than a direct ratio of instantaneous heart rate to speed. The defaults are 25 seconds for heart-rate acceleration and 80 seconds for deceleration; both can be adjusted.

A related problem arises at the beginning of an activity, when the field doesn't yet know your previous effort. You might have just started running, or you might have pressed Start while already moving. Rather than inventing an initial state, the field first gathers enough usable observations through a process called **State Acquisition**. This is why Adjusted Beat Cost may appear later than Net Beat Cost. It can take around a minute or several minutes; there is no fixed time limit. That's a worthwhile trade-off for avoiding unreliable numbers at the start.

The same kinetic model helps the field resume calculations after pauses. No model, however, can reconstruct everything that happened while observations were unavailable. The algorithm accounts for likely transitions, but some uncertainty is unavoidable.

## 4. Display Metric, Filtering and Sensor Data

Now that we've covered the main ideas behind Cost of Running, let's go through the settings in order. The names below match the English labels in the app.

### Display Metric — what to show on your watch

Net Beat Cost is selected by default. You can switch the field to any of these 12 metrics:

![Display Metric options in the Cost of Running settings](/img/cost-of-running/display-metric.png)

- **Net Beat Cost** — current net heartbeats per kilometre or mile.
- **Adjusted Beat Cost** — current Beat Cost adjusted for gradient and heart-rate kinetics, in beats per kilometre or mile.
- **Grade-Adjusted Pace** — current equivalent pace on flat ground, in minutes and seconds per kilometre or mile.
- **Grade** — current estimated gradient, in percent.
- **Cum. Fat Oxidation** — estimated cumulative fat oxidation, in grams.
- **Cum. Carb Oxidation** — estimated cumulative carbohydrate oxidation, in grams.
- **Lap Net Cost** — Net Beat Cost for the current lap.
- **Lap Adjusted Cost** — Adjusted Beat Cost for the current lap.
- **Lap GAP** — equivalent pace for the current lap.
- **Session Net Cost** — Net Beat Cost since the start of the activity.
- **Session Adjusted Cost** — Adjusted Beat Cost since the start of the activity.
- **Session GAP** — equivalent pace since the start of the activity.

Lap metrics refer to your current lap (including Auto Lap); Session metrics cover the activity so far. Average Beat Cost figures are calculated from the appropriate accumulated quantities, rather than taking an arithmetic mean of the instantaneous values displayed on screen.

**Display Metric does not determine what is recorded in your activity.** You can display Grade while recording Beat Cost, GAP and substrates. Conversely, you can display a metric without recording it.

If you change the selected metric during an activity, the previous display label may remain until the screen is reinitialised on some Garmin devices. This is a limitation of the Connect IQ display behaviour. If the necessary calculations have not been running, the field may display Next run. For that reason, it's best to select the metric before starting.

### Filtering — smoothing your data

The speed reported by the watch is itself an estimate affected by GPS and other sensor noise. Heart rate also varies naturally from moment to moment. Too little smoothing results in a jagged Beat Cost trace; too much makes the field slow to respond when you actually speed up. Filtering is always a trade-off between suppressing noise and retaining a useful response to real changes.

There are three options:

- **Normal** (default) — robust baseline smoothing. A good starting point for most runs.
- **Adaptive** — stronger smoothing of speed, with the filter relaxing temporarily when a change in movement is confirmed, including by cadence. Useful if speed readings fluctuate noticeably during otherwise steady running.
- **Adaptive+HR** — a similar approach that also uses heart-rate observations to help confirm changes in effort.

Adaptive filtering isn't necessarily better in every situation. A rapid change in heart rate, for example, isn't always caused by a change in speed. Try the options on several familiar runs without changing other settings at the same time. Look at both the charts and how quickly the field responds to genuine changes in pace, not just how smooth the lines are.

On devices with limited memory, such as the Forerunner 645 Music, only Normal is available. The main calculations and analytics are still supported.

### Sensor Data — heart rate and movement data

**Orthostatic Heart Rate (0 = Auto)** is your baseline standing heart rate. It is subtracted from the measured heart rate when calculating Net Beat Cost.

This is not your lowest overnight heart rate, nor is it necessarily the Resting Heart Rate reported by Garmin. Even standing still requires some effort, so a standing baseline is more appropriate for this model of running.

- **Auto (0)** — the field takes the available resting heart rate from your Garmin profile and adds 15 bpm. If that value is unavailable, the fallback is 60 bpm. This is a convenient starting estimate rather than a universal physiological constant.
- **35–120 bpm** — enter a value manually if you want to use your own standing heart rate. Measure it while standing quietly, allowing the reading to settle. Repeat the measurement under comparable conditions on different days and select a representative value.

On the phone, the numeric setting may technically accept values from 1 to 34; all of these are treated as Auto. Avoid changing the baseline simply to obtain lower Beat Cost figures. Doing so affects the comparability of your data over time.

**Require GPS** — On by default. If a reliable GPS fix is unavailable, the field does not provide current metrics that depend on speed and distance. Your watch may have switched to estimating running speed from its accelerometer, whose accuracy depends on calibration and how you are moving.

Keep Require GPS enabled for ordinary outdoor runs. For treadmill or indoor track running, or an activity profile that does not use GPS, you can deliberately switch this check off if you have reliable speed and distance data (for example, from a calibrated sensor). Disabling the check does not improve the accuracy of those data or provide missing elevation information.

The GPS check uses the quality status reported by Garmin. The field cannot reliably determine the exact source of the watch's current speed estimate, nor can it guarantee detection of a plausible but incorrect GPS signal. Substrate calculations do not directly require GPS.

## 5. Store FIT Data — what to record with your activity

![Store FIT Data options and Energy Substrates settings](/img/cost-of-running/fit-and-substrates.png)

FIT is the file format used by Garmin to record activities. Cost of Running adds its own fields during the run (for charts), at laps and in the session summary. All five groups are enabled by default:

| Option | Charts in Garmin Connect | Statistics |
|---|---|---|
| Net Beat Cost | Net Beat Cost | Net by lap; Net and Total for the session. |
| Adjusted Beat Cost | Adjusted Beat Cost | Adjusted by lap and for the session; uphill and downhill efficiency. |
| Grade-Adjusted Pace | GAP | GAP by lap and for the session; Equivalent Flat Distance and GAP Variability for the session. |
| Grade | Grade | — |
| Substrates | Cumulative grams of fat and carbohydrate | Session totals for each substrate. |

Beat Cost Drift and Beat Cost Model Deviation are enabled separately in Kinetics / Analytics, since they appear only in the session summary.

Switching off recording for a group stops the field from publishing its corresponding FIT values. It may still perform the calculations if they are needed for the selected display metric or by another enabled metric.

For example, if you disable **Grade** under Store FIT Data, the grade chart will not be recorded. Yet the field may still need to calculate grade for GAP, Adjusted Beat Cost or drift analysis. Calculating, displaying and recording a metric are distinct tasks, with calculation dependencies between metrics.

When a metric is not needed anywhere, its calculation can be skipped. This helps conserve the watch's resources. Don't expect a strictly proportional reduction in FIT file size or battery consumption, however, because some processing and recording overhead is shared.

## 6. Kinetics / Analytics — the physiological model and session analytics

![Kinetics / Analytics settings in Cost of Running](/img/cost-of-running/kinetics-and-analytics.png)

### Heart-rate kinetics settings

**HR Acceleration Time Scale (s)** — default 25 seconds; range 5–300 seconds. The characteristic time scale for heart rate to rise in response to an increase in equivalent intensity.

**HR Deceleration Time Scale (s)** — default 80 seconds; range 5–300 seconds. The characteristic time scale for heart rate to fall in response to a decrease in intensity.

What do we mean by a characteristic time scale? In a simple exponential response, the system covers approximately 63% of the distance from its previous state to the new one in one time constant. This is not the time it takes for your heart rate to settle completely.

A shorter time scale means a faster response in the model; a longer one means a slower response. Acceleration and deceleration are separate settings because the rate at which heart rate rises is not necessarily the rate at which it falls.

If you have no reason to change these values, leave the defaults in place. Personalising them is useful when you have several good-quality interval recordings and a sense of how your heart rate responds to changing effort. Compare the transition into a sustained effort with the recovery phase, and see how Adjusted Beat Cost and Model Deviation change on similar runs after changing a single setting. Make small adjustments, one at a time. It's much harder to identify the response time from a steady run with little variation in intensity. Setting a time scale too high or too low can leave systematic spikes or dips after changes in pace.

These two settings are not standalone fitness scores, medical measures or recovery metrics. They are model parameters. Version 2.0 does not automatically fit your individual coefficients.

### Calculate Drift — measuring changes in Beat Cost over time

On by default.

Over a long run, your heart rate may gradually rise while you maintain the same pace. The opposite pattern can occur as well: you maintain a similar heart rate but gradually slow down. In both cases, the cardiovascular cost of covering a unit of distance increases.

**Beat Cost Drift** estimates the relative change in Adjusted Beat Cost between a suitable early section of the run and a later section of the same duration. It is not simply a comparison of the average heart rates in the two halves of an activity.

The field looks for a steady early period to use as its **Reference Window**, then compares later valid periods against it (the **Comparison Window**). At the end of the run, it records the last valid result. The choice of windows takes the configured warm-up and cool-down exclusions into account.

For example, an early Beat Cost of 400 beats/km and a later cost of 432 beats/km give a drift of **+8%**. If the later cost is lower, drift can be negative. That does not automatically mean your fitness improved during the run: changes in conditions, intensity, terrain or your physiological state can also affect the result.

There are three settings:

| Setting | Default | Range | What it controls |
|---|---:|---:|---|
| Drift Window (min) | 10 | 5–30 min | The duration of both reference and comparison windows. |
| Drift Warmup Exclusion (min) | 10 | 0–120 min | How much of the start of an activity to exclude from the search for the reference window. |
| Drift Cooldown Exclusion (min) | 5 | 0–30 min | How much of the end of an activity to exclude so the estimate does not include the cool-down. |

With the defaults, aim for a run of roughly 35 minutes or longer if you want to accommodate a 10-minute warm-up exclusion, two distinct 10-minute windows and a 5-minute cool-down exclusion. The algorithm can also compare partially overlapping windows; finding a suitable and informative reference window may take additional time. Drift may be unavailable on short or very variable runs. If the field cannot find suitable sections for comparison that pass its internal checks, it will not publish a result.

The default settings are well suited to runs of about an hour. On longer runs, you can increase the window duration to average out local fluctuations. On shorter runs, a shorter window may make sense if two representative sections are still available. Avoid reducing the window to its minimum simply to get a number: very close or overlapping windows tell us little about long-term drift.

**Drift Warmup Exclusion** is unrelated to the Warmup and Init display states described earlier. It only affects drift analysis and helps prevent the expected gradual rise in heart rate at the start of an activity from being mistaken for long-term drift.

Drift is an interesting indicator of changes in running cost, not a direct measure of fatigue. Temperature, altitude gain, nutrition, changes in intensity and many other factors may affect it. Be especially careful when interpreting drift in interval sessions, and consider GAP Variability alongside it.

### Calculate Model Deviation — how well does the model fit your run?

On by default.

The model assumes a particular relationship between heart rate above baseline and equivalent running effort, with the heart-rate delay taken into account. This is a useful approximation, not an exact description of physiology. **Beat Cost Model Deviation** describes how far the field's model differs from observations across the activity. It is expressed as a percentage: 0% would represent a perfect fit within the model and the available measurement precision; higher values indicate larger deviations.

This metric is not a grade for your workout. It is a diagnostic of how well the model describes what actually happened. Even with perfectly accurate sensors, individual responses to hills, unusual intensity transitions or pronounced drift may lie outside what the simple model can explain.

A low Model Deviation on a steady run does not, by itself, prove that all of your kinetic parameters are correct. To identify those parameters, you need a variety of intensity transitions. When comparing settings, use several runs of similar character and examine the charts themselves. Don't tune your parameters to minimise the error on a single particular run.

### Substrates Altitude Correction — accounting for altitude

On by default.

This setting affects only the **estimated distribution of energy expenditure between fat and carbohydrate** as altitude above sea level changes.

At altitude, reduced oxygen availability generally narrows the attainable heart-rate range and increases the relative intensity of a given workload. A heart rate that represents a certain intensity at sea level may therefore correspond to a different metabolic effort at altitude. As relative intensity rises, carbohydrate usually contributes a greater share of energy.

Cost of Running models the shift and compression of the heart-rate zone range with altitude. Depending on the current heart rate, this may raise the estimated carbohydrate share and reduce the fat share. It does not alter the total calorie expenditure calculated by Garmin, the baseline heart rate used by the Beat Cost model, or GAP. The slope of a route and its altitude above sea level are different things.

This is still an approximate model. It redistributes estimated calories according to altitude and does not attempt to measure your personal degree of hypoxia or acclimatisation. If the watch supplies no usable elevation, the field calculates substrates without the altitude correction. The actual metabolic response can differ in acclimatised athletes and between individuals.

## 7. Energy Substrates — fat and carbohydrate

During prolonged aerobic exercise, the body uses several sources of energy. At relatively low intensity, fat often provides a larger share; as intensity rises, carbohydrate usually becomes more important. Heart rate by itself cannot tell us precisely how much of either substrate was oxidised. Training status, nutrition, exercise duration and individual physiology all influence that balance. Tests involving respiratory gas analysis can provide much more informative estimates.

If you have had suitable laboratory testing, you can use the results to personalise the field's metabolic profile. Otherwise, the default settings provide a practical starting point informed by published research.

### How the field calculates grams

Cost of Running uses the five running heart-rate zones in your Garmin profile, together with the calorie expenditure estimated by your Garmin watch during the activity. You can set the proportion of energy derived from fat for each zone; the remaining share is allocated to carbohydrate.

Default values:

| Setting | Energy from fat | Energy from carbohydrate |
|---|---:|---:|
| Zone 1 Fat Energy (%) | 69% | 31% |
| Zone 2 Fat Energy (%) | 55% | 45% |
| Zone 3 Fat Energy (%) | 35% | 65% |
| Zone 4 Fat Energy (%) | 13% | 87% |
| Zone 5 Fat Energy (%) | 3% | 97% |

These percentages refer to the **share of energy, not the share of mass**. In the model, a gram of fat provides approximately 9 kcal, compared with approximately 4 kcal for a gram of carbohydrate. This means a given amount of energy from fat corresponds to fewer grams.

The percentages are associated with the centres of your five heart-rate zones. The model interpolates smoothly between them, so crossing a zone boundary does not cause an artificial jump in the estimated substrate distribution.

The default values were chosen on the basis of scientific evidence, primarily as starting estimates for adult recreational runners with some endurance training experience. They are not five universal physiological constants, directly measured population averages or numbers taken from a single study. A well-trained endurance athlete may derive a greater share of energy from fat than a less-trained athlete at comparable relative intensity, but this depends on individual characteristics and the conditions. As with heart-rate zones, personalisation makes sense when you can support it with reliable observations.

For example, suppose Garmin estimates that you expended 100 kcal during a particular period and the model allocates 55% to fat. Using the approximate energy values of 9 kcal per gram of fat and 4 kcal per gram of carbohydrate, this gives 6.1 g of fat and 11.3 g of carbohydrate. The field accumulates these increments during the activity. The watch display and FIT file report the accumulated estimates rounded to whole grams.

**The model does not change Garmin's overall energy budget.** It distributes the available calorie increments between the two substrates. If essential heart-rate observations are missing — for example, during a data gap or when the watch switches between a chest strap and its optical sensor — some of the energy may remain unallocated. The field does not fill the gap with invented grams. Consequently, converting the recorded substrate totals back to kilocalories may give a slightly lower total than the one reported by Garmin.

### Make it your own

Each of the five fat energy percentages can be set from 0 to 100%. If you have relevant individual gas-exchange testing or another well-founded estimate of substrate utilisation at different intensities, adjust the settings accordingly. Make sure your **running** heart-rate zones in Garmin are appropriate, rather than relying on cycling zones or unrelated thresholds. Generally, the fat contribution should not increase as relative intensity rises.

Without such information, it is reasonable to keep the defaults and use the results as an approximate description of the nature of your effort. These data alone cannot determine your nutritional requirements, changes in body mass or body-fat stores, or how much glycogen remains. Carbohydrate consumed before, during or after a workout is not automatically subtracted from the carbohydrate oxidation estimate; real metabolism is far more complex.

If you don't need these data, you can switch off Substrates under Store FIT Data and select another display metric. The rest of the field will continue to work independently. Substrate calculations are relatively inexpensive, but disabling an unused calculation can still make a small contribution to resource savings.

## 8. What to look at in Garmin Connect after a run

Open the saved activity once your watch has synced. Connect IQ charts and statistics are usually displayed below the standard Garmin data. Look for them in the activity charts, lap table and session summary.

Garmin Connect may use different vertical-axis ranges for different charts; this is determined by Garmin, not by Cost of Running. Compare the actual values, not just how similar the lines look on screen. Garmin Connect may also draw a line between valid observations on either side of missing records. The connecting line does not mean Cost of Running reconstructed readings during that gap.

### Charts

- **Net Beat Cost** — how your original net cardiovascular cost changed throughout the run.
- **Adjusted Beat Cost** — the change in cost after accounting for terrain and heart-rate inertia. Compare it with Net Beat Cost, pace and heart rate.
- **Grade** — the local gradient, in percent. Comparing it with the elevation profile helps you identify individual climbs and descents.
- **Grade-Adjusted Pace** — a continuous trace of your equivalent pace. Garmin Connect formats its own pace fields in minutes and seconds, but third-party chart data cannot use that formatting in the same way. GAP on this chart is therefore recorded in whole seconds per kilometre or mile: 280 s/km, for example, means 4:40/km. This is a current limitation of Garmin Connect.
- **Cumulative Fat / Carb Oxidation** — the estimated accumulated grams of each substrate oxidised. The curves show running totals, not oxidation rates in grams per minute.

### Laps

Three additional metrics are available in the lap table when their recording options are enabled: **Net Beat Cost**, **Adjusted Beat Cost** and **Grade-Adjusted Pace**. They are particularly useful with Auto Lap by kilometre or mile, and for analysing the work intervals of a session. If you have a long climb on your route, you can also use the Lap button at the beginning and end of it to see the equivalent pace over the whole climb. GAP in the lap table is displayed in the familiar minutes-and-seconds format per unit of distance.

Lap Adjusted Cost may differ most from Net Cost during sections with changes in gradient or intensity. Transient effects and measurement errors also become particularly significant when the laps are very short.

### Session statistics

**Net Beat Cost, Total Beat Cost and Adjusted Beat Cost** — the accumulated cost measures for the entire activity, expressed per unit of distance. Comparing Net or Adjusted Beat Cost across similar runs can help you track changes in cardiovascular efficiency. Bear in mind the standing heart-rate baseline, the model and the running conditions.

**Equivalent Flat Distance (EFD)** — the equivalent distance on level ground according to the terrain model used by the field.

Imagine that you run 10 km in 50 minutes, but the additional net effort attributable to the terrain results in an equivalent flat distance of 11.5 km. Your actual average pace is 5:00/km, whereas your GAP is approximately 4:21/km. This is one way of expressing the extra cost imposed by the hills. In a real activity, the calculation uses valid observations from the watch; pauses, gaps and differences in sensor data mean that simply recalculating it from Garmin's overall time and distance may not produce exactly the same result.

**Grade-Adjusted Pace** — your average equivalent pace for the session. It is calculated from accumulated equivalent flat distance and the corresponding time, not by averaging every individual pace reading.

### Uphill and Downhill Beat Cost Efficiency

Some runners climb hills particularly well; others are more comfortable or efficient on descents. But how do we distinguish this from the effect of the gradient itself?

The field groups valid observations into uphill, downhill and relatively flat sections (gradients within ±3% are considered approximately flat). It calculates the adjusted cardiovascular cost for each group and compares the uphill and downhill values with the flat-ground value:

> **Efficiency = adjusted cost on flat ground / adjusted cost in the corresponding group × 100%.**

The cost in this comparison already incorporates the grade model and heart-rate kinetics. Efficiency is not a comparison of uphill speed with flat-ground speed. It tells us how well the Beat Cost estimates agree after the model's corrections.

| Uphill or Downhill Efficiency | How to interpret it |
|---|---|
| Around 100% | The adjusted average costs are comparable; the observations agree with the model's correction. |
| Below 100% | These sections were more costly in terms of heartbeats than the model suggests. |
| Above 100% | These sections were less costly in terms of heartbeats than the model suggests. |

Suppose your adjusted cost was 400 beats per kilometre of equivalent distance on flat ground and 500 beats per equivalent kilometre on descents. Downhill Efficiency would be 80%. All else being equal, this may indicate that the model overestimates the benefit you gain from running downhill. To bring the costs into agreement, your personal model would need to assign a higher cost to downhill running, reducing its pace advantage relative to level running.

Efficiency is not a school-style score bounded by 0 and 100: a value of 105% is possible. Nor does an efficiency of 80% imply a loss of 20% of your metabolic energy. These are ratios comparing terrain-specific adjusted costs. They help diagnose the mismatch between the model and your observations, so that the terrain correction can eventually be calibrated to your own running.

For calibration purposes, you need sufficiently representative sections of both the relevant slope and level running. If your activity is one continuous climb, for example, there may be no useful flat-ground reference. Compare multiple runs rather than drawing a broad conclusion from one difficult descent. Fatigue, steepness, technical terrain and running technique may all affect the result.

In v2.0, Uphill and Downhill Beat Cost Efficiency are diagnostic metrics intended to help with future individual calibration. The uphill and downhill correction coefficients are currently fixed. You can, however, experiment with the available kinetic time scales and see how the model's fit and terrain-specific costs change. Personalised grade-model settings are planned for future versions.

### GAP Variability

Two workouts with the same average pace or GAP can have very different structures. You might run steadily for an hour, or alternate fast and slow sections throughout that hour. **GAP Variability** helps describe that difference.

It measures variability in grade-adjusted speed, giving more weight to higher-intensity sections. In v2.0, it is expressed as a percentage on a scale that starts at zero. With almost constant equivalent effort, the value is near 0%. As variation in effort increases, the number rises. Close to steady running, it can be understood approximately as relative speed variability, but at larger variations it differs from an ordinary coefficient of variation.

Again, this is a description of the workout, not an assessment of how well you completed it. A high value during a planned interval workout is unsurprising; a low value during a steady long run or a hilly run at constant effort suggests a fairly uniform effort profile.

Together with **Beat Cost Drift** and **Beat Cost Model Deviation**, this can help you decide how meaningful a comparison of the early and late parts of an activity really is.

## 9. A few practical examples

### An easy run on a fairly flat route

Display Net Beat Cost and leave the other recording options enabled. After several familiar runs, you should begin to recognise your typical Beat Cost range. Don't try to hold a particular value at all costs; observe how it changes across your usual range of efforts and under similar conditions.

### Hills and trail running

Choose Grade-Adjusted Pace or Adjusted Beat Cost, and consider keeping Garmin's standard pace on the same screen. Don't expect to maintain the same actual pace on every slope. These metrics show how actual pace relates to equivalent intensity. Afterwards, examine Grade and Uphill/Downhill Efficiency. Remember that technical terrain and brief, high-intensity efforts may not be fully described by the grade model.

### Interval training

Choose Adjusted Beat Cost or Lap Adjusted Cost and use your usual lap functions. When reviewing the activity, compare work and recovery intervals with the heart-rate and Net Beat Cost traces. Heart-rate delay is particularly noticeable in these sessions, making them informative for studying your own kinetics.

### A long run

Look at how Adjusted Beat Cost evolves throughout the activity. In the summary, consider Beat Cost Drift, GAP Variability and Model Deviation. With substrates enabled, you can also see estimated accumulated fat and carbohydrate oxidation. Compare long runs at similar effort and under comparable route and environmental conditions.

### A minimal configuration

If you only care about Net Beat Cost, select it for display and leave its recording option enabled; disable the other Store FIT Data options as well as Calculate Drift and Calculate Model Deviation. The field then does not need to perform the additional terrain, kinetic and substrate calculations. Similarly, you can configure it to focus only on Grade or GAP. This is useful if you already use other Connect IQ fields and don't need all of the analytics.

## 10. When something looks unusual

| On your watch | What it means |
|---|---|
| Ready | The activity has not started yet. |
| Warmup | The field is waiting for usable observations from the watch's sensors. |
| Init | The initial kinetic state is being established, or there is not yet a reliable estimate for a grade-adjusted metric. |
| Stopped | There is almost no movement. The instantaneous cost of movement per unit of distance is undefined. |
| Paused | The activity timer is stopped. |
| No GPS | There is no adequate GPS fix with Require GPS enabled. |
| GPS? | The watch has not reported its current GPS quality status. |
| No HR | No usable heart-rate data are available. |
| No speed | No usable speed value is available. |
| No zones | Suitable running heart-rate zones are unavailable for substrate calculations. |
| Next run | The selected metric needs calculations that were not enabled at the start of the activity. Apply the new settings before starting your next activity. |
| -- | There are not yet enough data to display the selected metric. |

*The possible status messages.*

Depending on the chosen Display Metric, some of these states may not appear. Grade can retain its latest estimate during a stop, and accumulated substrate values and session averages have their own rules for availability.

**I've installed the field but can't find it on my watch.** Check that you have added it to the relevant activity profile, rather than only installing it from the store. Sync the device.

**I don't see the charts or statistics in Garmin Connect.** Make sure the field was added to the activity's data screens before starting, the relevant recording option was enabled, and the activity has been saved and fully synced. Some statistics need sufficient valid observations to become available. Different versions of Garmin Connect may also show custom fields in different locations.

**Adjusted Beat Cost displays Init for a long time, or my first lap has no value.** The initial state cannot always be identified equally quickly. The field waits rather than publishing an unreliable result. If it receives enough usable observations later, the estimate will become available as you continue running.

**The field stops displaying numbers indoors with Require GPS enabled.** This is expected for GPS-dependent metrics. Turn off that option before your next activity if you're confident in your independent source of speed and distance data. Missing GPS observations should not be interpreted as a grade or Beat Cost of zero.

**The substrate curves increase in steps.** Garmin provides calorie increments at discrete intervals, and the field records whole grams. This is normal for an accumulated metric. If the values are missing entirely, check your running heart-rate zones.

**The displayed labels remain the same after changing the metric or units.** Reopen the activity screen and start your next run with the updated settings. Cost of Running follows the pace units configured in Garmin.

## Final thoughts

Cost of Running is designed for exploring your own running data. It isn't intended to replace conventional heart rate or pace readings, your own perception of effort or exercise testing. Instead, it offers complementary measures of cardiovascular cost that take account of real terrain and the dynamics of your response to changing effort.

Start with a simple configuration and gradually add the metrics that help answer your questions. Relate the data to the kind of run you were doing and look for trends, rather than chasing a single supposedly correct number.

Perhaps you'll find that displaying just Grade-Adjusted Pace while reviewing the Grade chart afterwards is all you need. That's an entirely valid way to use the field. Future development may go in both directions: a dedicated data screen with several of these metrics together, and smaller specialist data fields that focus on individual metrics.

Feedback is welcome. It helps shape the direction of the project.

**[Cost of Running — Connect IQ Store](https://apps.garmin.com/apps/a10244aa-1158-4adb-a83d-440b3189acec)**

---

### Further reading

- A. E. Minetti et al., 2002. [Energy cost of walking and running at extreme uphill and downhill slopes](https://pubmed.ncbi.nlm.nih.gov/12183501/) — the laboratory model of energetic cost on slopes.
- Strava Engineering, 2017. [An Improved GAP Model](https://medium.com/strava-engineering/an-improved-gap-model-8b07ae8886c3) — an empirical model of grade-adjusted cardiovascular effort.
- Intervals.icu: [introduction of gradient-adjusted pace](https://forum.intervals.icu/t/gradient-adjusted-pace-pace-training-load/4031), [discussion of alternative GAP models](https://forum.intervals.icu/t/alternative-gap/112239).
- G. A. Brooks and J. Mercier, 1994. [Balance of carbohydrate and lipid utilization during exercise: the crossover concept](https://pubmed.ncbi.nlm.nih.gov/7928844/) — the changing contribution of substrates with exercise intensity.
- J. A. Romijn et al., 1993. [Regulation of endogenous fat and carbohydrate metabolism in relation to exercise intensity and duration](https://pubmed.ncbi.nlm.nih.gov/8214047/) — substrate utilisation at different intensities and durations.
- E. Maunder, D. J. Plews and A. E. Kilding, 2018. [Contextualising Maximal Fat Oxidation During Exercise: Determinants and Normative Values](https://pmc.ncbi.nlm.nih.gov/articles/PMC5974542/) — a review of individual variation and factors affecting fat oxidation.
- [The effects of environmental hypoxia on substrate utilisation during exercise: a meta-analysis](https://pubmed.ncbi.nlm.nih.gov/30813949/) — differences in metabolic responses to hypoxia at absolute and relative exercise intensities.
- Runalyze: [Uphill/Downhill Efficiency](https://runalyze.com/glossary/uphill-downhill-efficiency), [Variability Index](https://runalyze.com/glossary/variability-index) — related approaches to training analytics; the definitions and algorithms may differ.
- Garmin: [installing Connect IQ content](https://support.garmin.com/en-US/?faq=z1Jiv0P4Yg4DZX5LIif5L8), [adding a Connect IQ field to an activity](https://support.garmin.com/en-US/?faq=gyywAozBuAAGlvfzvR9VZ8), [changing settings in the Connect IQ Store app](https://support.garmin.com/en-US/?faq=TMj0wxIdjh382mBFh5rG46).
