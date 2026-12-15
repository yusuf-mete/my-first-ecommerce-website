#!/bin/bash
set -e
cd "$(dirname "$0")"
if ! command -v npm >/dev/null 2>&1; then
  printf 'Node.js LTS ve npm kurulu olmalı.\n'
  read -r -p 'Çıkmak için Enter tuşuna bas.'
  exit 1
fi
if [ ! -d node_modules ]; then npm ci; fi
printf '\nSafari adresi: http://127.0.0.1:5173\nDurdurmak için Control+C.\n\n'
npm run dev -- --port 5173 --strictPort
