#!/usr/bin/env bash
set -euo pipefail
export VITE_FIREBASE_EMULATORS=true
npm run dev -- --host 127.0.0.1 > /tmp/mfuentes-vite.log 2>&1 &
server=$!
trap 'kill "$server" 2>/dev/null || true' EXIT
for i in $(seq 1 60); do
  if curl -fsS http://127.0.0.1:5173/ >/dev/null; then break; fi
  sleep 1
done
curl -fsS http://127.0.0.1:5173/ >/dev/null
npx playwright test e2e/integration.spec.js --workers=1 --reporter=list
