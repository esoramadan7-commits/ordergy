#!/usr/bin/env bash
# The FULL suite, same checks as run.sh, in parallel: server tests, 3 groups of screens and the pictures together; then performance alone (its numbers need a quiet machine).
# Prints one line "ناجح X/N"; N is always every spec + every picture + every server test. A group that crashes counts as failed.
cd "$(dirname "$0")/../.." && python3 tools/build-parts.py --check && python3 tools/build-admin.py --check && python3 tools/i18n-check.py gate && python3 tools/i18n-check.py server gate || exit 1
export NODE_PATH=$(npm root -g); O=tools/test/results; mkdir -p $O; T=$(mktemp -d); t0=$SECONDS
S="papers-levels bubble mail-brevo notif-trip-end notif-sound zekr net-profit cancel-everywhere finger-scroll fee-rules switch-order return-handoff live-signals cash-settlement dispatch-grouping cash-reminder cash-sound sender-phone assistant-photo heavy-offers complaints crm-server crm-pages admin-session track-wait order-edit look-lang admin-fast admin-inbox site-links launch security push-open handlers signup"
for i in 0 1 2; do node tools/test/run.js --shard $i/3 >$T/$i 2>&1 & done
(for s in $S; do timeout 90 node tools/test/$s.js >$T/n-$s 2>&1 && ! grep -q '❌' $T/n-$s && grep -q '✅' $T/n-$s && echo ok || echo "bad $s"; done >$T/node
 node tools/test/run.js --visual-only "$@" >$T/v 2>&1) &
wait; node tools/test/run.js --perf-only >$T/p 2>&1
# whole order lives on the real server code: every step, both sides and the tables
tools/e2e/rules.sh >$T/rules 2>&1; r=1; [ "$(grep -c "· 0 فشل" $T/rules)" = 4 ] && ! grep -q "❌" $T/rules && r=0
ok=$(grep -c '^ok' $T/node); n=$(echo $S | wc -w); bad=$(grep '^bad' $T/node)
for f in 0 1 2 v p; do l=$(grep -o 'ناجح [0-9]*/[0-9]*' $T/$f | head -1); [ -z "$l" ] && { bad="$bad crash:$f"; n=$((n+1)); tail -5 $T/$f; continue; }; l=${l#* }; ok=$((ok+${l%/*})); n=$((n+${l#*/})); grep -h -A12 '^## ❌' $T/$f; done
n=$((n+1)); [ $r = 0 ] && ok=$((ok+1)) || { bad="$bad e2e-rules"; grep -A2 "❌" $T/rules; }
echo "المدة $((SECONDS-t0)) ث · ناجح $ok/$n $bad"; [ "$ok" = "$n" ] && [ -z "$bad" ]
