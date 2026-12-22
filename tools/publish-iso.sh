#!/usr/bin/env bash
# Publish without blocking edits: commits the current changes, runs the FULL suite on a snapshot of that commit
# in /tmp (so you can keep editing/building meanwhile), and publishes to main only if it passes every check (N/N).
# Usage: tools/publish-iso.sh "commit message"          (run it in the background; result in /tmp/og-iso.txt)
set -u
cd "$(dirname "$0")/.." || exit 1
msg="${1:-update}"
git checkout -q -- tools/test/results tools/test/baseline 2>/dev/null
git add -A && git commit -q -m "$msg

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01VdTSbEWSM2S46mkeDXZ9Hv" || true
sha=$(git rev-parse HEAD)
rm -rf /tmp/og-iso && mkdir -p /tmp/og-iso && git archive "$sha" | tar -x -C /tmp/og-iso
(cd /tmp/og-iso && OG_SPLIT=1 tools/test/full.sh --update-baseline 2>&1 | grep "ناجح\|❌") > /tmp/og-iso.txt
cat /tmp/og-iso.txt
if grep -Eq "ناجح ([1-9][0-9]+)/\1( |$)" /tmp/og-iso.txt; then
  git push -q -u origin claude/fix-flicker && git fetch -q origin main || exit 1
  rm -rf /tmp/og-pub; git worktree prune; git worktree add -q --detach /tmp/og-pub origin/main || exit 1
  (cd /tmp/og-pub && git merge -q "$sha" -m "Merge claude/fix-flicker" && git push -q origin HEAD:main) && echo "PUBLISHED $sha" || echo "MERGE/PUSH FAILED"
  git worktree remove --force /tmp/og-pub 2>/dev/null
  sleep 55; gh run list --branch main --workflow "Apps Script - deploy" --limit 1
else
  echo "NOT PUBLISHED (suite not all green)"
fi
