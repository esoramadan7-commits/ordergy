# ORDERGY: rules for Claude (apply every session)

- User is Esraa; reply in short Egyptian Arabic. Execute fast, explain little. Keep `/home/user/EDITS_LIVE.md` and the task list updated after every step.
- Locate the exact edit spot (grep) instead of reading whole files; batch related edits; never change features or design outside the request.
- **Testing policy:** after an edit under `apps-script/` run only the targeted check (`tools/test/run.sh --only "<spec name part>"`, add `--no-visual` if irrelevant). Run the FULL suite (`tools/test/run.sh`, ~2.5 min) once at the end of each phase. Never repeat tests without a reason. Do not publish if a check fails unless it is a listed known issue (⚠️). Report in one line.
- Only the demo courier account is ever used live (creds from env, never stored). Never save passwords anywhere.
- Never force-push or rewrite `main` history. Work on a branch and merge only when she says so. Apps Script is capped at 200 versions: batch pushes.
- Before big edits: `git branch stable/<date> origin/main` and push it (tags fail from this environment).
- Details: docs/TESTING.md, docs/BACKUP.md, docs/metrics.md, docs/COURIER_INDEX.md (regenerate with `python3 tools/gen-index.py`).
