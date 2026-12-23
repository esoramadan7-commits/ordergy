#!/usr/bin/env bash
# Every server scenario, 4 groups at once. Prints the failures and one total.
cd "$(dirname "$0")/../.." && export NODE_PATH=$(npm root -g); T=$(mktemp -d); for i in 0 1 2 3; do OG_SHARD=$i OG_SHARDS=4 timeout 110 node tools/e2e/rules.js "$@" >$T/$i 2>&1 & done; wait; cat $T/*
