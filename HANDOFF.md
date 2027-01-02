# Handoff: Psychiatry Mnemonic Reviewer (Memorable Psychiatry)

## 1. Project and audience
- Psychiatry mnemonic flashcards / quiz / study sheets for Dr. Isabella Navarro's psychiatry residents (MMWGH).
- Repo `isaymotion/MemorablePsychiatry`, branch `main` = GitHub Pages: https://isaymotion.github.io/MemorablePsychiatry/
- Dev tools + this doc: branch `dev-tools` (orphan; never merge into main).
- Live version: **2.4.0** (2027-01-02). 592 entries in 8 sets. The full, current handoff is `claude/handoff.md` in the claude.ai project; where this copy differs, that one is right.
- Set 8 = `data/kadiyala-mnemonics.js` on main (Kadiyala 2020; cards 4001–4007, name-only lists 4101–4134), edited by hand.

## 2. Fixed rules
- Shell follows the `isaymotion-app-design` skill (load it, plus `isaymotion-study-app`, before UI work). Hue teal 185, storage prefix `mp:v1:`, cache prefix `memorablepsychiatry-`.
- Attribution exact: `App created by Isabella Navarro, MD. Latest version <Month YYYY>. isaymotion@gmail.com`.
- Source wording is never changed: entry/heading/expansion stay as printed; only `card` decides front/back. Every entry has an "As printed in the source" panel.
- Version must agree in `data/app-meta.js`, `data/changelog.js` (new entry first) and `sw.js` VERSION; then run `make_offline_list.py`.
- Work on a branch, open a PR, merge only when she says so (auto mode blocks unasked merges).
- Her preference: use subagents for simple mechanical tasks; keep design, clinical content and final review yourself.

## 3. Architecture and data
Plain HTML/CSS/JS, no build. `index.html`, `css/app.css` (shared tokens + "study screens" section at the end), `js/app.js` (shared shell; app views in the "APP VIEWS: Psychiatry Mnemonic Reviewer" block), `data/mnemonics.js` (sets 1–6), `data/dsm-mnemonics.js` (set 7, generated), `sw.js`, `offline-files.json`, `tools/sync_dsm_mnemonics.js` (on main).

Sets (`window.MNEMONIC_SOURCES`): 1–5 = Pages 1–5 of the consolidated mnemonic resource (ids 1–241); 6 = Baskaran 2017 personality disorder mnemonics (ids 242–253); 7 = DSM-5-TR criteria mnemonics from DSMVapp (ids 1000 + chapter×100 + n, e.g. m4-02 → 1402; 298 entries).

Entry schema:
```js
{ id: 24, sourcePage: 1, category: 'Antidepressants', entry: 'FINISH', heading: 'FINISH',
  expansion: 'F — Flu-like…; I — Insomnia…', auditStatus: '…',
  card: { mode: 'expand',          // 'expand' = front is the mnemonic; 'recall' = front is the topic, back is the mnemonic
          front: 'FINISH', clue: 'Antidepressants', back: '', points: ['F — Flu-like…', '…'], note: '',
          skip: 'Duplicate of entry 144' /* optional: kept out of decks/quiz, still in Browse */ } }
```
DSM entries also have `card.letters` ([letter, word, detail]), `card.rule` ("4 of 7"), `card.caveat` (markdown **bold**), `card.src`, `card.original`, plus `dsmId`, `dx`.

Learner data (store keys under `mp:v1:`): `reviews` {id:{rating,interval,lastReviewed,nextReview,reviewCount}}, `hearts` [ids], `quiz`, `session`, `quizSession`, `cardSets`, `quizSets`. v1 keys `pmr-review-v2/hearts-v1/quiz-v3` migrate via `MIGRATE_KEYS` in app-meta.js. Ids must stay stable.

## 4. Recipes
**Re-sync DSM mnemonics after DSMVapp changes:** clone `isaymotion/DSMVapp`, `node tools/sync_dsm_mnemonics.js /path/to/DSMVapp`, bump version (2.1.x), changelog, sw VERSION, offline list, QA, PR.

**Add a new mnemonic set:** add a data file that pushes to `window.MNEMONICS` and sets `window.MNEMONIC_SOURCES[n]`; give each entry a `card`; add the script tag in index.html after `data/mnemonics.js`, add to `CORE` in sw.js; optionally a NAV tile and `X_SET` constant in app.js; About/disclaimer/sheet footer citation.

**Rebuild sets 1–6 card curation (only if needed):** `MP_V1_DATA=tools/v1-data.json python3 tools/build_data.py <repo>/data/mnemonics.js show` (dev-tools). Hand overrides live in `O` and `EXCLUDE` in build_data.py; PD entries in `PD`. NB: mnemonics.js on main is now the source of truth; only regenerate if you also carry over any later hand edits.

## 5. Commands
```
git clone --depth 1 https://github.com/isaymotion/MemorablePsychiatry mp && cd mp
git fetch --depth 1 origin dev-tools && git worktree add ../mp-devtools origin/dev-tools
S=<isaymotion-app-design skill dir>
python3 $S/scripts/make_offline_list.py .      # after every version bump
python3 $S/scripts/check_sw.py .               # PASS
python3 $S/scripts/check_design.py . --browser # "PASS — design contract met"; delete _qa/ after
PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers MP_ROOT=. MP_QA=/tmp/qa python3 ../mp-devtools/tools/qa.py
# passing: "bad detail []", "overflow False", "ERRORS []" for phone and desk; look at the screenshots
```
Chromium: `playwright install` fails offline; use `PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers`.

## 6. Status
| Item | State |
|---|---|
| Design refresh to shared shell | Done 2.0.0 |
| Card front/back audit, pages 1–5 (241) | Done; 9 skipped (dupes/headings) |
| Baskaran PD set (12) | Done |
| Quiz rebuild, set filters, study sheets | Done |
| DSM-5-TR set (298) + sync script | Done 2.1.0 |
| Duplicate mnemonics across sets (SIGECAPS, SUSPECT, DIG FAST…) | Both kept; not cross-linked |

## 7. Next steps (none requested yet)
- Next version 2.1.1/2.2.0; cache name follows automatically from sw VERSION.
- Ideas, not asked for: cross-link duplicate mnemonics ("Also in …"); a weekly DSM re-sync; Tagalog strings review (data/strings.js tl drafts).
- She may want: review of Varenicline/Codeine-style fronts where the drug name was inferred (ids 110, 90 etc.).

## 8. Pitfalls
- `gh pr create` failed; `gh api repos/.../pulls -f title -f head -f base` works. Merge: `gh api -X PUT .../pulls/N/merge -f merge_method=squash` (only after she says merge).
- Push with `git -c push.negotiate=true push` from the shallow clone.
- Starter NAV active match was exact-only; patched to prefix match for `#/browse/6`, `#/cards/session`.
- Session routes: `#/cards/start/<deck>` builds then `location.replace('#/cards/session')`.
- In Playwright, click sticky top-bar buttons with `page.mouse.click`, not `locator.click`.
- WebFetch of the live site can be a cached copy for ~15 min after a merge.

## 9. Files to re-attach
None needed. The PD source PDF (Baskaran 2017) is only needed to re-check the PD set wording.
