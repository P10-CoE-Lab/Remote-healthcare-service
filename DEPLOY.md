# Deploying the Remote Healthcare demo (server / AWS)

The whole application runs as Docker containers started by one file,
[docker-compose.yml](docker-compose.yml). There is no Python virtual
environment to create or activate on the server, and no `start.sh`.

## What runs

| Container | What it does | Port |
|---|---|---|
| `app` | Simulator + demo API + web UI (operator and clinician views) | 8000 |
| `rule-engine` | Alert rules, personalised baselines, email alerts | – |
| `mosquitto` | MQTT broker — simulator, rule engine and the real wrist unit connect here | 1883 |
| `influxdb` | Time-series database (kept on a volume) | internal |
| `telegraf` | Copies MQTT messages into InfluxDB | – |
| `grafana` | Dashboards | 3000 |
| `notification-service` | Sends alert emails | internal |
| `mailhog` | Fake inbox that catches alert emails (view them at port 8025) | 8025 |

`app` and `rule-engine` are the same Docker image started with different commands.

## One-time setup on the server

Requirements: Linux server with Docker and Docker Compose v2 (`docker compose`),
and this repository checked out. Nothing else is needed — Python and Node are
inside the images.

```bash
cp .env.example .env
cp Notification_Service/.env.example Notification_Service/.env
# edit .env: ALERT_EMAIL, LLM_PROVIDER, LLM_API_KEY (use LLM_PROVIDER=mock to run without an LLM)
```

## Start / stop

```bash
docker compose up -d --build     # start everything (first run builds the image: a few minutes)
docker compose ps                # all services should be "Up"
docker compose logs -f app rule-engine
docker compose down              # stop everything; InfluxDB and Grafana data are kept
```

Containers use `restart: unless-stopped`, so if the server is stopped and started
again, Docker brings the stack back by itself — as long as the Docker service is
enabled at boot (`sudo systemctl enable docker`). Stopping the EC2 instance after a
demo and starting it before the next one is therefore enough.

After the stack is up, open `http://<server>:8000`, then **add a patient** in the UI.
The patient list is held in memory, so patients must be re-added after every restart.

## Ports and the AWS security group

| Port | Needed by | Who should be allowed |
|---|---|---|
| 8000 | Demo UI / API | Sales and office IPs only |
| 3000 | Grafana | Sales and office IPs only |
| 8025 | Alert-email inbox | Sales and office IPs only |
| 1883 | MQTT — real wrist unit only | See "Real hardware" below |

Do not open any other port. InfluxDB, the notification service and MQTT-over-WebSocket
are intentionally not published.

## Real hardware wrist unit

The wrist unit connects to port 1883 on the server. Before exposing it:

- The broker currently allows anonymous connections (see `docker/mosquitto.conf`).
  Do not open 1883 to the whole internet in this state. Restrict it to known IPs,
  or add MQTT username/password (and ideally TLS) first.
- The unit has the broker address compiled in. Give the server a fixed address
  (Elastic IP and/or a DNS name) and set `MQTT_SERVER` in
  `hardware_test/ESP32_firmware/WorkerSafety-ESP32C6/workersafety/MQTTConfig.h`,
  then reflash once.
- The unit joins one Wi-Fi network, also compiled in. At a venue, use a fixed
  phone hotspot or travel router.

## Before this goes beyond internal demos

These are development defaults, kept so the stack works out of the box:

- InfluxDB admin password and token (`adminpassword` / `my-token`) appear in
  `docker-compose.yml`, `docker/telegraf.conf` and the Grafana datasource file.
  Change all three together.
- Grafana admin password defaults to `admin` — set `GRAFANA_ADMIN_PASSWORD` in `.env`.
- Alert emails go to Mailhog (a fake inbox). To send real email, configure the
  Gmail provider in `Notification_Service/.env` and `notification-config.yaml`.
- If an LLM provider other than `mock` is used, patient vitals are sent to that
  provider — confirm that is acceptable before showing real data.
