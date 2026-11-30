# Dockerfile
# -----------
# One image for BOTH Python programs in this repo:
#   - the simulator + demo API + web UI      (python run.py ...)
#   - the rule engine / alert notifier       (python -m rule_engine.service)
# docker-compose.yml starts the same image twice with different commands.
#
# Stage 1 builds the React UI (needs Node). Stage 2 is the runtime image
# (Python only — Node is not shipped).

# ── Stage 1: build the React clinician/operator UI ───────────────────────────
FROM node:20-slim AS ui-build
WORKDIR /build/demo/ui

# Install JS dependencies first (layer cache efficiency)
COPY demo/ui/package.json demo/ui/package-lock.json ./
RUN npm ci

# Vite is configured to write its output to ../static  (= /build/demo/static)
COPY demo/ui/ ./
RUN npm run build


# ── Stage 2: Python runtime ──────────────────────────────────────────────────
FROM python:3.11-slim

WORKDIR /app

# Install Python dependencies first (layer cache efficiency)
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Application code (see .dockerignore for what is left out)
COPY . .

# Built UI from stage 1 (replaces whatever demo/static held in the repo)
COPY --from=ui-build /build/demo/static/ ./demo/static/

RUN mkdir -p /app/logs

# Demo API / UI port
EXPOSE 8000

# Connection details come from environment variables, and the persona /
# scenario / mode come from the command — both are supplied by
# docker-compose.yml, so nothing is hardcoded here.
ENTRYPOINT ["python", "run.py"]
