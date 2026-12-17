#!/usr/bin/env bash
# Validasi nama subdomain client.
# Pemakaian: ./scripts/validate-subdomain.sh <nama>
set -euo pipefail
NAME="${1:-}"
REG="$(dirname "$0")/../clients.json"

if ! [[ "$NAME" =~ ^[a-z0-9][a-z0-9-]{2,29}$ ]]; then
  echo "ERROR: nama harus 3-30 karakter, huruf kecil, angka, atau tanda hubung." >&2; exit 1
fi
if [[ "$NAME" == *--* ]]; then
  echo "ERROR: tidak boleh ada dua tanda hubung berurutan." >&2; exit 1
fi
if command -v jq >/dev/null && jq -e --arg n "$NAME" '.reserved | index($n)' "$REG" >/dev/null; then
  echo "ERROR: '$NAME' adalah nama yang dicadangkan." >&2; exit 1
fi
if command -v jq >/dev/null && jq -e --arg n "$NAME" '.clients[$n]' "$REG" >/dev/null; then
  echo "ERROR: '$NAME' sudah dipakai." >&2; exit 1
fi
echo "OK: $NAME"
