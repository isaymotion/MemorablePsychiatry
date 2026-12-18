# dev-tools (not published)
Build/QA tools for isaymotion/MemorablePsychiatry. See HANDOFF.md.
- tools/cards.py, tools/build_data.py — card curation for sets 1–6 from tools/v1-data.json (the v1 data.json). Env MP_V1_DATA.
- tools/qa.py — Playwright smoke test (phone + desktop). Env MP_ROOT (repo dir), MP_QA (screenshot dir). Serves the repo on :8765.
The DSM sync script lives on main: tools/sync_dsm_mnemonics.js.
