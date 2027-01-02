/* What's new. Newest entry FIRST. version = semver string (also the key for the unseen badge),
   date = ISO YYYY-MM-DD. Item type: feature | update | correction | content.
   Optional per item: href (an in-app '#/...' link) shown as "Open". Add an entry for every release,
   then bump APP_META.version, VERSION in sw.js, and "Latest version" in the footer / README. */
window.APP_CHANGELOG = [
  {
    version: '2.4.0',
    date: '2027-01-02',
    title: 'More mnemonics from the Kadiyala review',
    items: [
      { type: 'content', text: 'New set with 7 more mnemonics from Kadiyala (General Psychiatry, 2020): IN SAD CAGES (depression), SIGECA (persistent depressive disorder), AND I C REST (generalized anxiety), CHESS (narcolepsy), CHEW THAT COP (substance use), GET FACT (paranoid PD) and UFO AIDER (schizotypal PD). Each has its counting rule, a DSM check and its source.', href: '#/browse/8' },
      { type: 'content', text: 'The same set lists, disorder by disorder, the mnemonics the review gives by name only, with who wrote them and links to the ones this app already spells out. These stay in Browse and search, not in flashcards or quizzes.' }
    ]
  },
  {
    version: '2.3.0',
    date: '2026-12-24',
    title: 'How to Use, with a guided tour',
    items: [
      { type: 'feature', text: 'New How to Use page in the menu: short guides to each part of the app. Tap Show me on a topic and the app points to the real buttons, one step at a time. New users are offered a short tour the first time they open the app.', href: '#/how-to-use' }
    ]
  },
  {
    version: '2.2.0',
    date: '2026-12-23',
    title: 'Full screen from the sidebar button',
    items: [
      { type: 'feature', text: 'On computers and iPad landscape, press the sidebar button once to hide the menu and again for full screen: the top bar, menu and bottom tabs disappear and the page fills the screen. On iPad portrait one press does it. The round button in the top-right corner, or Esc, brings everything back.' }
    ]
  },
  {
    version: '2.1.1',
    date: '2026-12-23',
    title: 'Clear top bar on iPhone',
    items: [
      { type: 'correction', text: 'On newer iPhones the top bar could look blurred when the app was opened from the Home Screen. It now stays clear of the blurred area.' }
    ]
  },
  {
    version: '2.1.0',
    date: '2026-12-18',
    title: 'DSM-5-TR criteria mnemonics',
    items: [
      { type: 'content', text: '298 mnemonics from the DSM-5-TR Study app, grouped by chapter (Neurodevelopmental to the Alternative PD model). Each shows the letters with what they stand for, the counting rule (e.g. “4 of 7”), the DSM check where the mnemonic and the manual differ, and its source.', href: '#/browse/7' },
      { type: 'feature', text: 'The DSM-5-TR set works in flashcards, quizzes, Browse (filter by chapter), Progress and Study sheets, and has its own home tile.' },
      { type: 'update', text: 'Some mnemonics are now in two sets (for example SIGECAPS and SUSPECT): the original sheet version and the DSM-checked version. Use the set filter on Flashcards and Quiz to choose.' }
    ]
  },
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
