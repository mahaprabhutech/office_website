#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
( cd backend && composer install --no-interaction --prefer-dist )
php scripts/setup-local.php
if [ ! -f frontend/node_modules/vite/bin/vite.js ]; then
  ( cd frontend && npm ci --no-audit --no-fund )
fi

( cd backend && exec php artisan serve --no-reload --host=127.0.0.1 --port=8000 --tries=1 ) &
backend_pid=$!
trap 'kill "$backend_pid" 2>/dev/null || true' EXIT
trap 'exit 130' INT TERM
cd frontend
npm run dev
