#!/usr/bin/env bash
# One command for all ORDERGY checks. Usage: tools/test/run.sh [--only text] [--no-visual] [--update-baseline]
cd "$(dirname "$0")/../.." && NODE_PATH=$(npm root -g) node tools/test/run.js "$@"
