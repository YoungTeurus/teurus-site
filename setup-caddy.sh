#!/usr/bin/env bash
set -euo pipefail

# Запускать на VM после deploy.ps1 (или вручную скопировав файлы).
# Добавляет маршрут teurus.online в Caddy, не трогая obsidian-sync.

LIVESYNC_DIR="${HOME}/obsidian-livesync"
CADDYFILE="${LIVESYNC_DIR}/Caddyfile"
MARKER="teurus.online, www.teurus.online"

if [[ ! -f "${CADDYFILE}" ]]; then
  echo "Caddyfile not found: ${CADDYFILE}" >&2
  exit 1
fi

if grep -q "${MARKER}" "${CADDYFILE}"; then
  echo "Caddy block for teurus.online already present."
else
  cat >> "${CADDYFILE}" <<'EOF'

teurus.online, www.teurus.online {
    reverse_proxy host.docker.internal:8080
}
EOF
  echo "Added teurus.online block to Caddyfile."
fi

cd "${LIVESYNC_DIR}"

# host.docker.internal fallback if 172.17.0.1 недоступен из контейнера
if ! grep -q 'host.docker.internal:host-gateway' docker-compose.yml 2>/dev/null; then
  echo "Tip: if reverse_proxy fails, add to caddy service in docker-compose.yml:"
  echo "  extra_hosts:"
  echo "    - \"host.docker.internal:host-gateway\""
  echo "  and use host.docker.internal:8080 in Caddyfile."
fi

docker compose up -d
docker compose logs --tail=20 caddy

echo "Check nginx: curl -s -o /dev/null -w '%{http_code}' http://127.0.0.1:8080/"
echo "Check site:  curl -I https://teurus.online"
