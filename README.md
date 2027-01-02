# Psychiatry Mnemonic Reviewer

Offline-first psychiatry mnemonic flashcards, quiz and study sheets for residents, on GitHub Pages.
Same shell as the other isaymotion apps (dark top bar, ☰ menu, back/forward, Display sheet, bottom tabs on phones, backup, What's new).

## Content
- **592 entries** in 8 sets: Pages 1–5 of the consolidated psychiatry mnemonic resource (241 entries) and the **personality disorder set** (12 DSM criteria mnemonics) from Baskaran M., “Mnemonics for personality disorders,” *TNNMC Journal of Mental Health Nursing* 5(1):43–44, 2017. The **DSM-5-TR set** (298, `data/dsm-mnemonics.js`) is synced from the DSM-5-TR Study app. **More from the Kadiyala Review** (41, `data/kadiyala-mnemonics.js`) adds 7 mnemonics and 34 name-only lists by disorder from Kadiyala PK, *General Psychiatry* 2020;33:e100109 (CC BY-NC 4.0, adapted).
- `data/mnemonics.js` keeps every source field as printed (`entry`, `heading`, `expansion`, `category`, `sourcePage`, `auditStatus`). Each entry also has a `card` that decides what shows on the flashcard:
  - `mode: "recall"` — front is the topic (drug, receptor, disorder), back is the mnemonic;
  - `mode: "expand"` — front is the mnemonic, back lists what each letter stands for;
  - `skip` — section headings and duplicates stay in Browse but out of decks and quizzes.
- Every mnemonic page has an “As printed in the source” panel.

## Features
Flashcards with Hard / Medium / Easy spacing (due, new, hard, random, hearted decks; set filter; study one set in order) · Quiz (name the mnemonic / what is it for, missed-question retry) · Browse by set and topic · Progress · Educator two-column study sheets (print or save as PDF) · search · light/dark, text size, colour themes · backup / import · offline copy.

- **How to Use** (menu > How to Use): short guides to each part of the app, with a guided tour on the real screens. The words and steps are in `data/howto.js`; `js/tour.js` is the shared engine and is the same file in every app.

## Files
`index.html`, `css/app.css`, `js/app.js`, `js/skins.js`, `js/offline.js`, `data/*.js`, `sw.js`, `offline-files.json`, `manifest.webmanifest`, `icons/`.

## Publishing
Version lives in three places that must agree: `data/app-meta.js`, `data/changelog.js` (new entry first) and `VERSION` in `sw.js`. Then run `make_offline_list.py` so the Offline copy panel matches.

## Attribution
App created by Isabella Navarro, MD. Latest version January 2027. isaymotion@gmail.com
