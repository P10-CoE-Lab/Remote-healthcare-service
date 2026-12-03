
#!/bin/bash
set -euo pipefail

DEPLOY_DIR="${DEPLOY_DIR:?DEPLOY_DIR environment variable is required}"

echo "Starting Remote Healthcare deployment..."
echo "Deployment directory: $DEPLOY_DIR"

cd "$DEPLOY_DIR"

ECR_REGISTRY=$(grep '^ECR_REGISTRY=' .env | cut -d '=' -f2-)

if [ -z "$ECR_REGISTRY" ]; then
    echo "ERROR: ECR_REGISTRY is missing from .env"
    exit 1
fi

AWS_REGION=$(echo "$ECR_REGISTRY" | cut -d '.' -f4)

echo "Logging in to Amazon ECR..."
aws ecr get-login-password --region "$AWS_REGION" \
  | docker login --username AWS --password-stdin "$ECR_REGISTRY"

echo "Pulling images..."
docker compose pull

echo "Starting containers..."
docker compose up -d --no-build --remove-orphans

echo "Deployment completed."
docker compose ps
