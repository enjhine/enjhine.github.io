#!/usr/bin/env bash
# Membuat subdomain client baru: folder + registry.
# Pemakaian: ./scripts/add-client.sh <nama> "<nama pemilik>" "<email>"
set -euo pipefail
NAME="${1:?nama subdomain wajib}"
OWNER="${2:?nama pemilik wajib}"
EMAIL="${3:?email wajib}"
ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
REG="$ROOT_DIR/clients.json"

"$ROOT_DIR/scripts/validate-subdomain.sh" "$NAME"

DEST="$ROOT_DIR/clients/$NAME"
mkdir -p "$DEST"
cp -r "$ROOT_DIR/clients/_template/." "$DEST/"
sed -i "s/{{SUBDOMAIN}}/$NAME/g; s/{{OWNER}}/$OWNER/g" "$DEST/index.html"

TMP="$(mktemp)"
jq --arg n "$NAME" --arg o "$OWNER" --arg e "$EMAIL" --arg d "$(date -u +%F)" \
  '.clients[$n] = {owner:$o, email:$e, status:"active", created:$d}' "$REG" > "$TMP"
mv "$TMP" "$REG"

echo "Selesai: https://$NAME.enjhine.xyz"
echo "Commit folder clients/$NAME dan clients.json, lalu push."
