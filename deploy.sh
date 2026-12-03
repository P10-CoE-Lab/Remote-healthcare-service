
#!/bin/bash
set -Eeuo pipefail

# Usage: ./deploy.sh IMAGE_TAG

IMAGE_TAG="${1:?Application image tag is required}"

AWS_REGION="ap-south-1"
SECRET_ID="p10poc/healthcare/env"
COMPOSE_FILE="docker-compose-prod.yaml"

echo "Starting Remote Healthcare deployment"

# --------------------------------------------------
# 1. Retrieve ECR configuration from Parameter Store
# --------------------------------------------------

ECR_REGISTRY=$(aws ssm get-parameter \
  --name "/remote-healthcare/deploy/ecr-registry" \
  --region "$AWS_REGION" \
  --query "Parameter.Value" \
  --output text)

ECR_REPOSITORY=$(aws ssm get-parameter \
  --name "/remote-healthcare/deploy/ecr-repository" \
  --region "$AWS_REGION" \
  --query "Parameter.Value" \
  --output text)

if [[ -z "$ECR_REGISTRY" || -z "$ECR_REPOSITORY" ]]; then
  echo "ERROR: ECR configuration is missing"
  exit 1
fi

echo "ECR configuration retrieved successfully"

# --------------------------------------------------
# 2. Validate deployment files
# --------------------------------------------------

test -f "$COMPOSE_FILE"
test -f docker/mosquitto.conf
test -f docker/telegraf.conf
test -d docker/grafana
test -f Notification_Service/notification-config.yaml
test -d Notification_Service/templates

# --------------------------------------------------
# 3. Retrieve application environment from Secrets Manager
# --------------------------------------------------

umask 077

aws secretsmanager get-secret-value \
  --secret-id "$SECRET_ID" \
  --region "$AWS_REGION" \
  --query SecretString \
  --output text > .env

# --------------------------------------------------
# 4. Add deployment configuration to .env
# --------------------------------------------------

cat >> .env <<EOF

ECR_REGISTRY=${ECR_REGISTRY}
ECR_REPOSITORY=${ECR_REPOSITORY}
IMAGE_TAG=${IMAGE_TAG}
EOF

chmod 600 .env

# --------------------------------------------------
# 5. Prepare Notification Service environment
# --------------------------------------------------

mkdir -p Notification_Service

cp .env Notification_Service/.env

chmod 600 Notification_Service/.env

# --------------------------------------------------
# 6. Login to private Amazon ECR
# --------------------------------------------------

aws ecr get-login-password \
  --region "$AWS_REGION" \
  | docker login \
      --username AWS \
      --password-stdin "$ECR_REGISTRY"

# --------------------------------------------------
# 7. Validate Docker Compose configuration
# --------------------------------------------------

docker compose \
  -f "$COMPOSE_FILE" \
  --env-file .env \
  config --quiet

# --------------------------------------------------
# 8. Pull all production images from private ECR
# --------------------------------------------------

echo "Pulling Docker images from private ECR"

docker compose \
  -f "$COMPOSE_FILE" \
  --env-file .env \
  pull

# --------------------------------------------------
# 9. Start production containers
# --------------------------------------------------

echo "Starting Remote Healthcare services"

docker compose \
  -f "$COMPOSE_FILE" \
  --env-file .env \
  up -d --no-build --remove-orphans

# --------------------------------------------------
# 10. Display Docker Compose status
# --------------------------------------------------

echo "===== Docker Compose Status ====="

docker compose \
  -f "$COMPOSE_FILE" \
  --env-file .env \
  ps

# --------------------------------------------------
# 11. Display all running Docker containers
# --------------------------------------------------

echo "===== All Running Docker Containers ====="

docker ps

echo "Remote Healthcare deployment completed successfully"
