#!/usr/bin/env bash
# One command for all ORDERGY checks. Usage: tools/test/run.sh [--only text] [--no-visual] [--update-baseline]
cd "$(dirname "$0")/../.." && python3 tools/build-parts.py --check && python3 tools/build-admin.py --check && python3 tools/i18n-check.py gate && python3 tools/i18n-check.py server gate || exit 1; NODE_PATH=$(npm root -g) node tools/test/run.js "$@"
