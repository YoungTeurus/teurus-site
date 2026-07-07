#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")"

echo "Pulling latest..."
git pull --ff-only

echo "Starting nginx..."
docker compose up -d

echo "Site status:"
curl -s -o /dev/null -w "http://127.0.0.1:8080 → %{http_code}\n" http://127.0.0.1:8080/
