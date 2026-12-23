#!/bin/sh
# Puts dist/ on the public preview link (GitHub Pages, folder site/ on main). Touches nothing outside site/. Usage: tools-live.sh "message"
set -e; cd "$(dirname "$0")/.."; W=/tmp/og-main; git fetch -q origin main; [ -d $W ] || git worktree add -q --detach $W origin/main; cd $W; git checkout -q --detach origin/main
git rm -rq --cached site; mkdir -p site; rsync -a --delete "$OLDPWD/website/dist/" site/; sed -i 's#<meta charset="utf-8">#<meta charset="utf-8"><meta name="robots" content="noindex">#' site/*.html site/en/*.html
git add site; [ "$(git diff --cached --name-only | grep -vc '^site/')" = 0 ] || { echo 'files outside site/ changed, stopping'; exit 1; }
git commit -qm "$1"; git push -q origin HEAD:main; git log --oneline -1
