/* What's new. Newest entry FIRST. version = semver string (also the key for the unseen badge),
   date = ISO YYYY-MM-DD. Item type: feature | update | correction | content.
   Optional per item: href (an in-app '#/...' link) shown as "Open". Add an entry for every release,
   then bump APP_META.version, VERSION in sw.js, and "Latest version" in the footer / README. */
window.APP_CHANGELOG = [
  {
    version: '2.0.0',
    date: '2026-12-18',
    title: 'New look, fixed flashcards, personality disorder mnemonics',
    items: [
      { type: 'update', text: 'Design refresh to match the other apps: dark top bar with menu and back/forward, Display sheet (text size, light/dark, colours), bottom tabs on phones, hub home with a Continue card, What’s new and backup of your progress.' },
      { type: 'content', text: '12 personality disorder mnemonics from Baskaran (2017): SUSPECT, DISTANT, ME PECULIAR, CORRUPT, IMPULSIVE, DESPAIRER, PRAISE ME, ACTRESSS, GRANDIOSE, CRINGES, RELIANCE and SCRIMPER.', href: '#/browse/6' },
      { type: 'correction', text: 'Flashcard fronts and backs checked one by one. About 120 cards showed the answer on the front, repeated the front on the back, or asked “what mnemonic is paired with this entry” when the entry was the mnemonic. Each card now shows a clear prompt and a clean answer; letter mnemonics are listed letter by letter.' },
      { type: 'correction', text: 'Duplicates (MSE, Calm-pulsions, Cluster A and B) and section headings with no mnemonic (SRIs, ACEIs, Cannabinoids, Family therapy, Support groups) are kept in Browse but left out of decks and quizzes.' },
      { type: 'update', text: 'Quiz rebuilt: “Name the mnemonic” and “What is it for?” questions with distractors from the same topic, the full card shown after each answer, and a set filter. The “which source page” questions were removed.' },
      { type: 'feature', text: 'Choose which sets go into your flashcard decks and quizzes, or study one set in order. Every mnemonic keeps an “As printed in the source” panel.' },
      { type: 'update', text: 'Your ratings, hearted cards and quiz scores carry over from the old version automatically.' }
    ]
  },
  {
    version: '1.18.0',
    date: '2026-10-31',
    title: 'Text size',
    items: [
      { type: 'feature', text: 'Text size adjuster in the top bar, saved on this device.' }
    ]
  }
];
