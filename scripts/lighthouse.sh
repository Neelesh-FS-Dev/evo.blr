#!/usr/bin/env bash
# Builds the site, serves the production output on a dedicated port, runs Lighthouse for every
# route on desktop and mobile emulation (served by scripts/serve-dist.mjs), and writes JSON reports to qa/lighthouse (git-ignored).
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
PORT=4283
OUT="$ROOT/qa/lighthouse"
LOG="$(mktemp)"
mkdir -p "$OUT"
cd "$ROOT"

npm run build >/dev/null
node "$ROOT/scripts/serve-dist.mjs" "$ROOT/dist" "$PORT" >"$LOG" 2>&1 &
SERVER_PID=$!
trap 'kill $SERVER_PID 2>/dev/null || true; rm -f "$LOG"' EXIT

for _ in $(seq 1 60); do
  curl -sf "http://127.0.0.1:$PORT/" >/dev/null && break
  sleep 0.5
done

CHROME_FLAGS="--headless=new --no-sandbox"
ROUTES=("/" "/menu" "/experience" "/gallery" "/visit")
for preset in desktop mobile; do
  for route in "${ROUTES[@]}"; do
    name="$preset-$(echo "$route" | sed 's#/#-#g; s#^-$#home#; s#^-##')"
    args=(--only-categories=performance,accessibility,best-practices,seo --chrome-flags="$CHROME_FLAGS" --output=json --output-path="$OUT/$name.json" --quiet)
    if [ "$preset" = "desktop" ]; then args+=(--preset=desktop); fi
    npx lighthouse "http://127.0.0.1:$PORT$route" "${args[@]}" || echo "lighthouse failed for $preset $route"
  done
done
echo "reports written to $OUT"
