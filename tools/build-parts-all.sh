#!/bin/bash
# every generated file of apps-script/ in one go
cd "$(dirname "$0")/.." && python3 tools/build-i18n.py && python3 tools/build-skin.py && python3 tools/build-parts.py && python3 tools/build-admin.py && python3 tools/gen-index.py
