/* Rebuild data/dsm-mnemonics.js from a checkout of isaymotion/DSMVapp.
   Usage: node tools/sync_dsm_mnemonics.js /path/to/DSMVapp
   Ids are stable: 1000 + chapter*100 + mnemonic number (m4-02 -> 1402), so ratings and hearts survive re-syncs.
   Card mode: "expand" (front = the mnemonic, recall the letters) unless the mnemonic's own name already spells
   out most of its letters, in which case "recall" (front = what it is for, recall the mnemonic). */
const fs = require('fs'), path = require('path');
const root = process.argv[2];
if (!root) { console.error('usage: node tools/sync_dsm_mnemonics.js /path/to/DSMVapp'); process.exit(1); }
const out = [], chapters = {};
global.SP = { add: (ch, kind, arr) => { if (kind === 'mnemonics') arr.forEach(m => out.push(Object.assign({ ch }, m))); } };
const chSrc = fs.readFileSync(path.join(root, 'data/chapters.js'), 'utf8');
for (const m of chSrc.matchAll(/id: '(ch\d+)', number: (\d+),[^\n]*?title: '([^']+)'/g)) chapters[m[1]] = { n: +m[2], title: m[3] };
for (const d of fs.readdirSync(path.join(root, 'data')).filter(x => /^ch\d+$/.test(x)).sort()) {
  const f = path.join(root, 'data', d, 'mnemonics.js');
  if (fs.existsSync(f)) eval(fs.readFileSync(f, 'utf8'));
}
const w = s => s.toLowerCase().replace(/[^a-z0-9]/g, '');
const entries = out.map(m => {
  const ch = chapters[m.ch], num = +m.id.split('-')[1];
  const words = m.letters.map(l => w(l[1].split(/[ ,:(]/)[0]));
  const hits = words.filter(x => x.length > 2 && w(m.name).includes(x)).length;
  const recall = hits >= Math.max(2, Math.floor(words.length / 2));
  return {
    id: 1000 + ch.n * 100 + num, sourcePage: 7, dsmId: m.id, dx: m.dx,
    category: 'Ch ' + ch.n + ' · ' + ch.title,
    entry: m.name, heading: m.short, expansion: m.letters.map(l => l[0] + ' — ' + l[1] + (l[2] ? ': ' + l[2] : '')).join('; '),
    auditStatus: m.source ? 'Published mnemonic, DSM-5-TR checked in the DSM-5-TR Study app. Source: ' + m.source : 'Original mnemonic written for the DSM-5-TR Study app, checked against DSM-5-TR',
    deduplicationKey: 'dsm-' + m.id,
    card: {
      mode: recall ? 'recall' : 'expand',
      front: recall ? m['for'] : m.name,
      clue: recall ? '' : m['for'],
      back: recall ? m.name : '',
      points: m.letters.map(l => l[0] + ' — ' + l[1]),
      note: '',
      letters: m.letters, rule: m.short, caveat: m.caveat || '', src: m.source || '', original: !!m.original
    }
  };
}).sort((a, b) => a.id - b.id);
const js = '/* DSM-5-TR criteria mnemonics, synced from isaymotion/DSMVapp (data/chNN/mnemonics.js) by tools/sync_dsm_mnemonics.js.\n' +
  '   Do not edit by hand: fix the mnemonic in DSMVapp, then re-run the sync. ' + entries.length + ' mnemonics. */\n' +
  'window.MNEMONIC_SOURCES = window.MNEMONIC_SOURCES || {};\n' +
  'window.MNEMONIC_SOURCES[7] = ' + JSON.stringify({ label: 'DSM-5-TR', title: 'DSM-5-TR Criteria Mnemonics', short: 'DSM-5-TR', cite: 'From the DSM-5-TR Study app (isaymotion.github.io/DSMVapp). Published mnemonics are adapted from Kadiyala PK, Mnemonics for diagnostic criteria of DSM V mental disorders: a scoping review, General Psychiatry 2020;33:e100109 (CC BY-NC 4.0); the rest were written for that app. Each card names its source.' }) + ';\n' +
  'window.MNEMONICS = (window.MNEMONICS || []).concat(' + JSON.stringify(entries, null, 1) + ');\n';
fs.writeFileSync(path.join(__dirname, '..', 'data', 'dsm-mnemonics.js'), js);
console.log(entries.length + ' DSM mnemonics written; ' + entries.filter(e => e.card.mode === 'recall').length + ' recall-mode');
