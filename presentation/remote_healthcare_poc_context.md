# Remote Healthcare Monitoring POC — Context for Management Presentation

This document explains, in plain language, what has actually been built so far in the
Remote Healthcare Monitoring proof-of-concept. It is a factual feature summary only —
it does not suggest how to structure or design any presentation from it.

---

## 1. What This Project Is

A system that watches cardiac patients wearing a wrist/chest device, continuously tracks
their vital signs, and automatically warns clinicians when something looks wrong —
without a nurse having to stare at a screen all day.

It is built as a proof-of-concept to show a client what a real remote patient monitoring
product would look and feel like, end to end: from a sensor on a patient's body, to a
live dashboard, to an automatic alert, to an AI-written clinical explanation of that alert.

## 2. What Problem It Solves

Cardiac patients recovering at home, or considered at-risk, currently rely on periodic
check-ins or hospital visits to catch problems like an abnormal heart rate or low blood
oxygen. By the time symptoms are noticed, the patient may already be in trouble. This
system keeps a continuous eye on the patient's vitals and flags danger the moment it
starts, not after the fact.

## 3. Who Is Being Monitored (Patient Profiles)

The system currently ships with 5 different patient profiles, each representing a
different kind of cardiac patient with different "normal" vital sign ranges:

- Cardiac patient (65, known cardiac risk)
- Elderly hypertensive patient (72, high blood pressure)
- Young arrhythmia patient (34, known irregular heartbeat)
- Post-surgery recovery patient (58, recovering from an operation)
- Diabetic cardiac patient (67, diabetes plus cardiac risk)

A sixth profile represents a real physical wearable device (see Section 9) rather than a
scripted patient.

New patient types can be added later without writing any code — they are simple
configuration files, not programming.

## 4. What Can Happen to a Patient (Demo Scenarios)

To make live demos realistic and repeatable, the system can play out 8 different
scripted clinical stories, for example:

- Normal resting vitals (baseline, nothing wrong)
- A sudden tachycardia (racing heart) episode that peaks and then recovers
- A low blood-oxygen event
- A slow-heart-rate (bradycardia) episode
- A combined event — heart rate rising and oxygen dropping at the same time (most severe)
- A patient recovering from an alert state back to normal
- A gradual stress pattern building up over time
- A nighttime oxygen drop during sleep

Each scenario can be replayed at high speed for a demo — for example, a 30-minute
clinical event can be compressed to play out in 3 minutes, so a client can watch an
entire episode unfold live during a meeting instead of waiting 30 real minutes.

## 5. What Gets Measured

For every patient (simulated or real hardware), the system tracks:

- Heart rate (bpm)
- Blood oxygen / SpO2 (%)
- Heart rate variability (a stress/recovery indicator)
- Skin temperature
- Movement / activity level (from a motion sensor)
- Whether a fall was detected
- Battery level of the wearable device

## 6. Automatic Alerting — Two Layers

The system evaluates the incoming vitals in two different ways, mirroring how a real
production system would be designed:

**On-device style checks (instant):** Simple threshold checks that would run directly on
the wearable device itself — e.g. "oxygen just dropped below 93%" or "a fall was just
detected." These fire immediately, with basic noise filtering so a single bad reading
doesn't cause a false alarm.

**Cloud-style checks (sustained/contextual):** More sophisticated checks that look at a
rolling window of recent readings rather than a single moment, so a brief blip doesn't
trigger a false alert. Current rules include:

- Sustained fast heart rate (tachycardia) held for 30 seconds
- Sustained slow heart rate (bradycardia) held for 30 seconds
- Heart rate variability staying critically low for 2 minutes (cardiac stress marker)
- Combined danger: heart rate high AND oxygen low at the same time (flagged as the most
  severe combination)
- Combined danger using movement data: heart rate high while the patient is NOT moving —
  distinguishes a genuine cardiac event from a normal heart-rate rise during exercise
  (see Section 10, sensor fusion)
- Instant fall alert: a confirmed fall from the wearable's motion sensor fires right
  away rather than waiting for a time window, since a fall is a single-moment event, not
  a sustained trend

Each alert carries a calculated risk score (0–100) and a risk level (none / low / medium
/ high / critical), so clinicians see not just "something is wrong" but "how wrong."

## 7. Automatic Email Notifications

When an alert is serious enough (warning or above — informational alerts are excluded),
the system automatically sends a clinical alert email describing the patient, the
problem, the severity, and the risk score. A cooldown period prevents the same problem
from spamming repeated emails. The email delivery system is reusable — today it is
configured to send test emails to a local inbox for demo purposes, and can be switched
to real Gmail delivery with a small configuration change (no code changes).

## 8. Live Dashboards

There are two different dashboards, aimed at two different audiences:

**Clinical dashboards (Grafana):**
- A fleet-wide view showing all currently monitored patients on the same charts, useful
  for spotting who is deteriorating relative to everyone else
- A per-patient detail view with live gauges (heart rate, oxygen, HRV), a live risk
  score, and historical trend charts — clicking a link on a patient's card jumps
  straight into that patient's detail view, already filtered, no manual setup needed

**Operational control panel (custom web app):**
- Shows every patient currently being monitored, their live vitals, a risk badge, a
  progress bar for the current scenario, a mini trend graph, and battery level
- A scrolling feed of recent alerts, color-coded by severity
- Lets a demo operator add a new simulated patient (choose profile + scenario), remove a
  patient, or manually trigger a specific clinical event on demand — useful for steering
  a live demo in real time
- A second, simplified "client/clinician" view of the same data, without the
  operational controls, suitable for showing to a non-technical audience or a client on
  a shared screen

## 9. Real Physical Hardware — Not Just Simulation

This is not purely a software simulation. The project includes two real, physical
wearable prototypes built on ESP32 microcontrollers, and their data flows through the
exact same pipeline as the simulated patients:

- An early scripted cardiac-monitoring hardware prototype, publishing simulated-but-real
  device data over the same real-time pipeline
- A second, more advanced wrist-unit prototype with genuinely real sensors: a heart
  rate/oxygen sensor (finger-based), a motion sensor (for activity and fall detection),
  and a body temperature sensor. This device computes real heart rate variability
  on-device, detects real falls, and reports real device battery level.

A key reliability feature: if the wearer's finger isn't actually on the sensor, the
device correctly reports "no reading" instead of a misleading zero value — so the
system never mistakes "finger not on the sensor" for a life-threatening low heart rate.
This kind of real-world data-quality handling is exactly the sort of problem a
production medical device has to solve.

Only one real hardware device can be registered at a time in the current prototype (by
design, since only one physical unit exists today) — the software path fully supports
more, this is simply the current physical hardware count.

## 10. Sensor Fusion (Combining Multiple Signals)

Rather than looking at heart rate alone, the system can combine heart rate with motion
data from the same wrist device to make smarter judgment calls. For example: a high
heart rate while the patient is actively moving is normal (exercise); the same high
heart rate while the patient is sitting still is flagged as a materially more concerning
signal, since it can no longer be explained by exertion. This is an example of the kind
of "smarter than a single threshold" logic a real clinical product needs.

## 11. AI-Personalised Baselines ("What's Normal for THIS Patient")

Standard medical thresholds (e.g. "heart rate over 100 is high") are the same for every
patient, but every person's normal resting heart rate is a little different. This
system can automatically learn what is normal for each individual patient by watching
their own data over time, and then judges future readings against their personal normal
rather than a generic population number — reducing false alarms for patients who are
naturally on the high or low end of normal.

Three modes are available for how a patient's personal baseline is established, chosen
per patient:

- **Learned (default):** the system watches the patient for a few minutes, learns their
  personal normal automatically using a statistical anomaly-detection model, then
  switches to using it. No clinician input required.
- **Population default:** instantly uses the standard medical range for that patient
  type (no learning period), useful when there isn't time to wait for the system to
  learn, or as a safe starting point.
- **Clinician-defined:** a clinician can manually type in what they consider a normal
  range for that specific patient (e.g. based on the patient's medical history), and the
  system uses exactly that range instead of guessing. The patient shows a clear "awaiting
  clinician input" indicator until this is provided. A clinician can also reset a patient
  back to automatic learning at any time.

This control is available directly in the clinician-facing view of the dashboard (not
just the internal operator tool), since in a real deployment there is no "demo
operator" — only clinicians and patients.

Each patient card visually shows which mode is active (AI-personalised, clinician-set,
population default, or awaiting clinician input), so it's always clear at a glance how
that patient's alerting is currently calibrated.

## 12. Explainable AI — Alerts a Human Can Understand

Raw alerts (e.g. "Rule H2-cloud fired, threshold 100, value 112") don't mean much to a
person glancing at a dashboard. The system uses an AI language model to translate each
alert into a short, plain-English clinical explanation — a few sentences describing what
happened and why it matters, generated automatically the first time someone views that
alert.

On top of that, a clinician can request a full on-demand clinical summary for any
patient at any time — a more thorough AI-generated briefing covering the patient's
recent status, using their real recent readings, their personal baseline, and their
recent alert history as source material, not a canned template.

## 13. How the Pieces Fit Together (High Level, Non-Technical)

1. A patient's wearable device (real or simulated) continuously streams vital sign
   readings.
2. Those readings travel over a lightweight real-time messaging system used by IoT
   devices, into a time-series database built for exactly this kind of continuous
   sensor data.
3. Two rule-checking layers — one instant, one pattern-aware — watch the incoming data
   live and decide if something needs attention.
4. When something needs attention: an alert is generated with a calculated risk score,
   shown instantly on the dashboards, optionally explained in plain English by AI, and
   emailed to the care team if serious enough.
5. Everything a clinician needs to review — live numbers, trend charts, alerts, AI
   explanations — is visible from a web browser, no special software installation
   required.

This mirrors how a real production remote-monitoring product would be architected — the
only piece that would be replaced in a real deployment is swapping more of the simulated
patients for more real wearable devices, which the pipeline already fully supports today.

## 14. Current Status Summary

Fully working and demonstrated today:
- 5 simulated patient profiles, 8 clinical demo scenarios
- Two real physical hardware wearable prototypes, live on the same pipeline
- Two-layer automatic alerting (instant + sustained), including instant fall detection
- Sensor fusion (heart rate + motion) for smarter alerting
- Automatic email notifications for serious alerts
- Live clinical dashboards (fleet-wide and per-patient)
- Operator control panel to run and steer demos
- A separate clinician/client-facing view of the same live data
- AI-personalised per-patient baselines, with 3 selectable modes (automatic, population
  default, clinician-defined) and a visible status indicator per patient
- AI-generated plain-English explanations for individual alerts
- AI-generated full clinical summaries on demand, per patient

Explicitly not built yet (by design, not an oversight):
- Full raw ECG waveform capture/synthesis (the system currently uses heart rate and
  oxygen readings to tell the clinical story, which is sufficient for the dashboards)
- Feeding in a patient's broader electronic health record (EHR) history — noted as a
  possible future direction, not started
- Support for more than one simultaneous real hardware device (current limit is a
  physical hardware count, not a software limitation)
