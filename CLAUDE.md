# ORDERGY: rules for Claude (apply every session)

- User is Esraa; reply in short Egyptian Arabic. Execute fast, explain little. Keep `/home/user/EDITS_LIVE.md` and the task list updated after every step.
- Locate the exact edit spot (grep) instead of reading whole files; batch related edits; never change features or design outside the request.
- **After ANY edit under `apps-script/` run `tools/test/run.sh` (about 2 min, real client code + demo fixtures, no Apps Script version used).** Do not publish if a check fails unless the failure is listed as a known issue (⚠️). Report the result in one line.
- Only the demo courier account is ever used live (creds from env, never stored). Never save passwords anywhere.
- Never force-push or rewrite `main` history. Work on a branch and merge only when she says so. Apps Script is capped at 200 versions: batch pushes.
- Before big edits: `git branch stable/<date> origin/main` and push it (tags fail from this environment).
- Details: docs/TESTING.md, docs/BACKUP.md, docs/metrics.md, docs/COURIER_INDEX.md (regenerate with `python3 tools/gen-index.py`).
