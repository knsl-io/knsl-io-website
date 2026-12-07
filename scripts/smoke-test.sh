#!/usr/bin/env bash
# Smoke test the production build: serves dist/ with `astro preview` and checks that key routes render real content.
#
# Usage: scripts/smoke-test.sh                          (serves a fresh `npm run build`)
#        BASE_URL=https://knsl.io scripts/smoke-test.sh (checks a deployed site)
set -euo pipefail

cd "$(dirname "$0")/.."

PORT="${PORT:-4323}"
SERVER_PID=""
LOG=""

cleanup() {
    if [[ -n "$SERVER_PID" ]]; then
        # astro preview records itself in a lock file; `stop` shuts it down and clears the lock
        node_modules/.bin/astro preview stop >/dev/null 2>&1 || kill "$SERVER_PID" 2>/dev/null || true
    fi
}
trap cleanup EXIT

if [[ -z "${BASE_URL:-}" ]]; then
    if [[ ! -f dist/index.html ]]; then
        echo "No build found, run 'npm run build' first." >&2
        exit 1
    fi
    BASE_URL="http://127.0.0.1:$PORT"
    if curl -fs "$BASE_URL/" >/dev/null 2>&1; then
        echo "Port $PORT is already in use, refusing to test a stale server" >&2
        exit 1
    fi
    LOG="$(mktemp)"
    node_modules/.bin/astro preview --host 127.0.0.1 --port "$PORT" >"$LOG" 2>&1 &
    SERVER_PID=$!
    for _ in $(seq 1 60); do
        curl -fs "$BASE_URL/" >/dev/null 2>&1 && break
        sleep 0.5
    done
fi

FAILURES=0

# check <path> <expected http status> [<text expected in body>]
check() {
    local path="$1" status="$2" needle="${3:-}"
    local body code
    body="$(mktemp)"
    code="$(curl -s -o "$body" -w '%{http_code}' "$BASE_URL$path")"
    if [[ "$code" != "$status" ]]; then
        echo "FAIL $path: expected HTTP $status, got $code"
        FAILURES=$((FAILURES + 1))
    elif [[ -n "$needle" ]] && ! grep -qF -- "$needle" "$body"; then
        echo "FAIL $path: body does not contain '$needle'"
        FAILURES=$((FAILURES + 1))
    else
        echo "OK   $path ($code)"
    fi
    rm -f "$body"
}

check / 200 "In-depth learning resources and"
check / 200 'href="https://theservingstack.com"'
check / 200 'href="https://kubedojo.com"'
check / 200 'href="https://knsl.dev"'
check / 200 'href="https://scribeflow.io"'
check / 200 'href="https://pixhive.io"'
check / 200 '"@type":"Organization"'
check / 200 'id="learning"'
check / 200 'id="projects"'
check / 200 'id="blog"'
check / 200 'rel="canonical" href="https://knsl.io"'
# Tab titles: "<page> | KNSL", home "KNSL | <description>"
check / 200 '<title>KNSL | In-depth learning resources and tools for software engineers</title>'
check /about 200 '<title>About | KNSL</title>'
check /privacy-policy 200 '<title>Privacy Policy | KNSL</title>'
check /cookie-policy 200 '<title>Cookie Policy | KNSL</title>'
check /about 200 "independent studio"
check /about 200 'rel="canonical" href="https://knsl.io/about"'
check /contact 200 "contact@knsl.io"
check /cookie-policy 200 "This site sets no cookies"
check /privacy-policy 200 "knsl.io is the website of KNSL"
check /privacy-policy 200 "GitHub Pages"
check /terms-of-service 200 "governed by French law"
check /sitemap.xml 200 "<loc>https://knsl.io/about</loc>"
check /robots.txt 200 "Sitemap: https://knsl.io/sitemap.xml"
check /icon.svg 200 "KNSL icon"
check /favicon.ico 200
check /apple-icon.png 200
check /images/knsl-logo.png 200
# Social preview (1200x630), shared link cards
check / 200 'content="https://knsl.io/images/social-preview.png"'
check /images/social-preview.png 200
# Analytics: Umami Cloud, production builds only
check / 200 'data-website-id="bdc1fd1a-4998-4536-8628-657fca699b0f"'
check /this-page-does-not-exist 404 "This page doesn"

if [[ "$FAILURES" -gt 0 ]]; then
    echo "$FAILURES check(s) failed"
    [[ -n "$LOG" ]] && { echo "--- server log ---"; cat "$LOG"; }
    exit 1
fi
echo "All smoke checks passed"
