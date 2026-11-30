# Remote Healthcare Monitoring Simulator

A scenario-driven IoT simulator for a remote cardiac monitoring POC.
Simulates patients wearing wrist/chest devices (PPG + ECG), publishing realistic biometric streams over MQTT to InfluxDB and Grafana — built as a live demo and development tool.

---

## What This Is

The simulator generates realistic biometric sensor data for cardiac patients and feeds it through a full IoT pipeline. A dual-layer rule engine (deterministic edge rules + ML-based personalised anomaly detection) evaluates the data and fires clinical alerts. An LLM integration produces AI-generated clinical briefings on demand.

**Pipeline:**
```
Simulator → MQTT → Telegraf → InfluxDB → Grafana
                           ↘ Rule Engine → Alerts → Demo UI + Notifications
```

**Key capabilities:**
- Scenario-driven patient simulation (tachycardia, bradycardia, SpO₂ drops, HRV stress, recovery)
- Multi-patient fleet management (add/remove patients at runtime via the UI)
- Edge rules — fast deterministic threshold detection
- Cloud rules — personalised anomaly detection using Isolation Forest (per-patient baseline)
- AI clinical briefings via Gemini, Claude, or OpenAI
- Email/SMS alert notifications via configurable channels
- React-based clinician UI (operator view + patient view)

---

## Quick Start

### 1. Clone and enter the repo

```bash
git clone https://github.com/P10-CoE-Lab/Remote-healthcare-service.git
cd Remote-healthcare-service
```

### 2. Configure environment

```bash
cp .env.example .env
cp Notification_Service/.env.example Notification_Service/.env
# Edit .env — at minimum set ALERT_EMAIL and LLM_PROVIDER (use mock to run without an LLM key)
```

### 3. Start everything (Docker — recommended)

Requires Docker with Docker Compose. Nothing else to install: Python and Node
are inside the images, and there is no virtual environment to activate.

```bash
docker compose up -d --build     # first run builds the images (a few minutes)
docker compose ps                # all services should be "Up"
```

Then open http://localhost:8000 and **add a patient** (patients are held in
memory, so they must be re-added after every restart).

```bash
docker compose logs -f app rule-engine   # follow the Python services' logs
docker compose down                      # stop everything (data volumes are kept)
```

This is the same setup used on a server — see [DEPLOY.md](DEPLOY.md) for the
AWS/server runbook (ports, security group, start/stop, hardening notes).

> Older installs have the `docker-compose` (hyphenated) command instead of
> `docker compose` — both work the same here.

### Alternative: local development without Docker for the Python code

Use this only when editing the Python code and wanting changes to apply without
rebuilding an image. It runs the infrastructure in Docker and the simulator and
rule engine directly on your machine.

```bash
python3 -m venv .venv
.venv/bin/pip install -r requirements.txt

(cd demo/ui && npm install && npm run build)   # build the React UI into demo/static

./start.sh      # uses .venv/bin/python — no need to activate the environment
./stop.sh
```

> **Run one setup at a time.** `docker-compose.yml` (full stack) and
> `docker-compose.dev.yml` (infrastructure only, used by `start.sh`) use the same
> ports, so running both together fails — and two copies of the Python services
> fighting over one MQTT connection show up as endless disconnect/reconnect.

---

## Services and Ports

| Service | URL | Credentials |
|---|---|---|
| Demo UI (React) | http://localhost:8000 | — |
| Grafana | http://localhost:3000 | admin / admin (set `GRAFANA_ADMIN_PASSWORD` in `.env` to change) |
| Mailhog (email preview) | http://localhost:8025 | — |
| MQTT broker | localhost:1883 | none (anonymous) — used by the simulator and real hardware |
| InfluxDB | http://localhost:8086 | token: `my-token` — published only by the local-development setup (`start.sh`) |

With the Docker setup, InfluxDB, the notification service and MQTT-over-WebSocket
are intentionally **not** published to the host.

---

## Demo UI

The React UI has two views:

**Operator view** (`http://localhost:8000`)
Add and remove patients from the monitoring fleet. Each patient can be assigned a persona and scenario. Start/stop simulation per patient. View fleet-wide alert feed.

**Patient / Clinician view** (`http://localhost:8000/operator`)
Per-patient vitals (heart rate, SpO₂, HRV sparklines). Real-time alert feed with SHAP-based explanations. AI Briefing button generates a full four-section clinical summary on demand.

For development with hot-reload:
```bash
cd demo/ui
npm run dev      # starts Vite dev server at http://localhost:5173
                 # proxies /api requests to http://localhost:8000
```

---

## Available Personas

| File | Description |
|---|---|
| `cardiac_patient.yaml` | Female, 65 yrs, known cardiac risk |
| `diabetic_cardiac.yaml` | Diabetic patient with cardiac comorbidity |
| `elderly_hypertensive.yaml` | Elderly patient with hypertension |
| `post_surgery_recovery.yaml` | Post-cardiac-surgery recovery patient |
| `young_arrhythmia.yaml` | Young patient with arrhythmia |
| `generic_wearable_patient.yaml` | Real-hardware wearer (no scripted narrative) — see [Hardware Devices](#hardware-devices) |

---

## Hardware Devices

Two physical devices publish real sensor data into the same pipeline as the
Python simulator, using the exact same MQTT contract (`iots/{poc_type}/{persona_id}/{sensor_name}`)
so the rest of the stack (Telegraf, InfluxDB, Grafana, rule engine, operator UI)
cannot tell a real device apart from a simulated one:

| Device | Firmware | `device_id` | Persona |
|---|---|---|---|
| Cardiac patient sim (scripted playback on real hardware) | `hardware_test/ESP32_firmware/cardiac_patient_sim.ino` | `hw-cardiac-01` | `cardiac_patient` |
| Wrist unit (real MAX30102 PPG + ADXL345 accel + TMP102 temp) | `hardware_test/ESP32_firmware/WorkerSafety-ESP32C6/workersafety/` | `hw-wrist-01` | `generic_wearable_patient` |

The wrist unit is a real wearable — its `heart_rate`/`spo2`/`heart_rate_variability`
readings go to `0` with `quality: "bad"` and `fault_active: true` whenever a finger
isn't on the sensor (rather than a fake number), so the app layer never mistakes
"no data" for a genuine clinical reading. `body_temperature` is published for
display only and never drives alerting. Register a hardware device as a patient
card via the "Real Hardware" toggle in Add Patient — only one hardware patient
can be registered at a time.

To add a live patient card for the wrist unit, add a patient with source
`hardware`, `device_id: hw-wrist-01`, `persona_id: generic_wearable_patient`.

---

## Available Scenarios

| File | Story | Duration | Compression |
|---|---|---|---|
| `health/tachycardia_episode.yaml` | Resting → sudden tachycardia → recovery | 30 min | 10× (3 real min) |
| `health/bradycardia_episode.yaml` | Gradual heart rate drop → bradycardia alarm | 30 min | 10× |
| `health/low_spo2_event.yaml` | SpO₂ drop with tachycardia response | 30 min | 10× |
| `health/hrv_stress_pattern.yaml` | HRV deterioration pattern indicating stress | 30 min | 10× |
| `health/combined_deterioration.yaml` | Multi-parameter deterioration (HR + SpO₂ + HRV) | 45 min | 10× |
| `health/night_episode.yaml` | Nocturnal event — bradycardia + SpO₂ dip | 30 min | 10× |
| `health/recovery_progression.yaml` | Gradual recovery from an acute episode | 45 min | 10× |
| `health/normal_resting.yaml` | Stable vitals baseline, no events | 30 min | 10× |

---

## Rule Engine

The rule engine runs as a separate service alongside the simulator.

**Edge layer** (`rule_engine/edge/`)
Deterministic YAML-configured threshold rules. Fires immediately when a vital crosses a defined boundary. Rules defined in `config/edge_rules.yaml`.

**Cloud layer** (`rule_engine/cloud/`)
Personalised anomaly detection using Isolation Forest. Learns each patient's individual baseline over the first ~40 data points, then flags deviations. Rules defined in `config/cloud_rules.yaml`. SHAP values explain each anomaly flag.

The rule engine service subscribes to MQTT, evaluates incoming vitals, and publishes alerts back to MQTT. The demo API picks these up and routes them to the UI.

---

## LLM Integration

Clinical summaries and per-alert explanations are generated by an LLM provider. Configure in `.env`:

```bash
# Provider: mock | anthropic | openai | gemini
LLM_PROVIDER=gemini
LLM_API_KEY=your-api-key-here

# Optional model overrides — leave blank to use provider defaults
LLM_FAST_MODEL=          # used for per-alert explanations
LLM_QUALITY_MODEL=       # used for on-demand patient summaries
```

| Provider | Fast model (per-alert) | Quality model (summary) |
|---|---|---|
| `mock` | Built-in template (no API key) | Built-in template |
| `gemini` | gemini-3.5-flash | gemini-3.5-flash |
| `anthropic` | claude-haiku-4-5-20251001 | claude-sonnet-4-6 |
| `openai` | gpt-4o-mini | gpt-4o |

---

## Email Notifications

Alerts can be emailed to a clinician. Configure in `.env`:

```bash
ALERT_EMAIL=clinician@hospital.com
ALERT_EMAIL_NAME="Remote Monitoring Team"
ALERT_COOLDOWN_SECONDS=120     # minimum gap between emails for the same patient + rule
NOTIFICATION_SERVICE_URL=http://localhost:8001
```

Email is delivered via Mailhog in development (visible at http://localhost:8025). No real email is sent unless you configure an SMTP provider in `Notification_Service/notification-config.yaml`.

---

## Project Structure

```
├── personas/                  WHO is being simulated (YAML)
├── scenarios/health/          WHAT happens to them (YAML)
│
├── simulator/
│   ├── core/                  Scenario engine, YAML loaders, condition mapper
│   ├── engine/                Signal, noise, correlation, fault generators
│   ├── sensors/               Per-sensor generators and registry
│   └── transport/             MQTT publisher
│
├── rule_engine/
│   ├── edge/                  Deterministic threshold rules
│   ├── cloud/                 Isolation Forest personalised anomaly detection
│   ├── llm/                   LLM provider, context builder, summariser
│   ├── alert_notifier.py      Routes alerts to Notification Service
│   └── service.py             Standalone MQTT microservice entrypoint
│
├── demo/
│   ├── demo_api.py            FastAPI backend (fleet, patients, alerts, summaries)
│   ├── static/                Built React UI (output of npm run build)
│   └── ui/                    React + TypeScript + Tailwind source
│
├── Notification_Service/      Email/SMS/webhook notification microservice
│
├── config/
│   ├── edge_rules.yaml        Edge rule definitions
│   └── cloud_rules.yaml       Cloud rule definitions
│
├── docker/                    Grafana dashboards, Telegraf, Mosquitto config
├── docker-compose.yml         Whole stack in containers (recommended; used on servers)
├── docker-compose.dev.yml     Infrastructure only, for local development with start.sh
├── Dockerfile                 Image for the app and rule engine (builds the React UI too)
├── DEPLOY.md                  Server / AWS runbook
├── .env.example               Environment variable template
├── requirements.txt
├── run.py                     Simulator entry point
├── start.sh                   Local development: infrastructure in Docker + Python on the host
└── stop.sh                    Stop the local-development setup
```

---

## Environment Variables

Copy `.env.example` to `.env` and set:

> With the Docker setup, `docker-compose.yml` overrides the connection settings
> (`MQTT_HOST`, `INFLUXDB_URL`, `NOTIFICATION_SERVICE_URL`, ...) so containers
> find each other by service name. Only the alert and LLM settings in `.env`
> need your attention. The `localhost` values below apply to the
> local-development setup.

```bash
# Alert email (leave blank to disable)
ALERT_EMAIL=
ALERT_EMAIL_NAME="Healthcare Monitoring Team"
ALERT_COOLDOWN_SECONDS=120
NOTIFICATION_SERVICE_URL=http://localhost:8001

# MQTT
MQTT_HOST=localhost
MQTT_PORT=1883

# InfluxDB
INFLUXDB_URL=http://localhost:8086
INFLUXDB_TOKEN=my-token
INFLUXDB_ORG=iot_org
INFLUXDB_BUCKET=iot_poc

# LLM
LLM_PROVIDER=mock          # mock | anthropic | openai | gemini
LLM_API_KEY=
LLM_FAST_MODEL=
LLM_QUALITY_MODEL=
```

---

## Running Tests

```bash
pytest tests/
```

---

## Adding a New Persona (No Code Required)

1. Copy `personas/_template.yaml`
2. Fill in baseline sensor ranges and alert thresholds
3. Save with a descriptive name, e.g. `pediatric_cardiac.yaml`
4. Select it in the UI when adding a patient

## Adding a New Scenario (No Code Required)

1. Copy `scenarios/_template.yaml`
2. Define phases (time windows with sensor ranges) and scripted events
3. Reference an existing persona
4. Save in `scenarios/health/` — it appears automatically in the UI dropdown
