#!/usr/bin/env bash
# Menonaktifkan subdomain client (tidak menghapus folder).
# Pemakaian: ./scripts/disable-client.sh <nama>
set -euo pipefail
NAME="${1:?nama wajib}"
ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
REG="$ROOT_DIR/clients.json"
TMP="$(mktemp)"
jq --arg n "$NAME" '.clients[$n].status = "disabled"' "$REG" > "$TMP" && mv "$TMP" "$REG"
echo "$NAME dinonaktifkan."
