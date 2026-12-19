#!/usr/bin/env bash
# نهاية المهمة: يحسب المدة ويسجلها في docs/WORKLOG.md
cd "$(dirname "$0")/.."
IFS='|' read -r s n < /tmp/og_task_start
d=$(( $(date +%s) - s )); m=$((d/60)); r=$((d%60))
echo "| $(date +%F\ %H:%M) | $n | ${m}د ${r}ث |" | tee -a docs/WORKLOG.md
