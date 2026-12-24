/* How to Use: this app's own guide topics and tour steps. Shared topics (menu, Aa, backup, offline, install, updates) come from js/tour.js.
   Format and writing rules: app-howto-tour skill. Test after any change: python scripts/check_howto.py <app>. */
window.HOWTO = {
  prefix: 'mp:v1:',
  restore: ['session'],   // Show me opens a new deck: put the reader's own unfinished deck back afterwards
  quick: ['around', 'cards', 'quiz', 'browse', 'display', 'backup'],
  topics: [
    {
      id: 'cards', title: 'Study with flashcards', summary: 'New, due, hard and hearted cards',
      body: [
        { steps: ['Tap **Cards** and choose a deck. Start with **New cards**, then come back for **Due today**.', 'Say the answer first, then tap **Show answer**.', 'Rate yourself **Hard**, **Medium** or **Easy**.'] },
        'Hard cards come back tomorrow. Easy ones wait longer.',
        'Want only some topics? Tap the names under **Sets in your decks**. Tap the heart on a card to add it to your own **Hearted** deck.',
        'If you stop halfway, **Continue** on the Cards page takes you back to the same card.'
      ],
      tour: [
        { quick: true, at: '#/cards', target: 'main .deck[href="#/cards/start/new"]', title: 'Start with new cards', text: 'Pick a deck, say the answer first, then flip the card. Cards you have rated come back under Due today.' },
        { at: '#/cards/start/new', target: '#fc', title: 'Say it first', text: 'Try to remember it before you look. Tap the heart to keep a card in your own deck.' },
        { target: ['#fc [data-flip]', '#fc'], title: 'Check your answer', text: 'The answer opens on the card.', act: 'Tap Show answer.', try: true },
        { target: ['main .rate', '#fc'], title: 'Rate how well you knew it', text: 'Hard cards come back tomorrow. Easy ones wait longer.' }
      ]
    },
    {
      id: 'quiz', title: 'Take a quick quiz', summary: 'Ten questions at a time',
      body: [
        { list: ['**Mixed**: both kinds of question.', '**Name the mnemonic**: see the topic and pick its mnemonic.', '**What is it for?**: see the mnemonic and pick its topic.', '**Missed**: try again the ones you got wrong.'] },
        'Tap the names under **Sets in the quiz** to choose what it covers.'
      ],
      tour: [
        { quick: true, at: '#/quiz', target: 'main .deck[href="#/quiz/start/mixed"]', title: 'Quiz yourself', text: 'Ten questions at a time. The ones you miss are kept so you can try them again.' }
      ]
    },
    {
      id: 'browse', title: 'Look up a mnemonic', summary: 'By set, by topic or by word',
      body: [
        'Tap **Browse** and pick one of the 7 sets, or scroll down and type a word in the box to filter the whole list.',
        'Tap a mnemonic to see what each letter stands for. **As printed in the source** shows the original wording.',
        'The personality disorder and DSM-5-TR criteria sets also have their own links in the menu.'
      ],
      tour: [
        { quick: true, at: '#/browse', target: '#bq', title: 'Find a mnemonic', text: 'Type a word, such as serotonin, to filter the list. Or pick a set above.' },
        { at: '#/browse/1', target: 'main a[href="#/cards/start/set/1"]', title: 'Study one set', text: 'Every set can be studied on its own as flashcards.' }
      ]
    },
    {
      id: 'progress', title: 'See your progress', summary: 'What you have reviewed, set by set',
      body: ['**Progress**, in the menu, shows how many cards you have reviewed in each set, and your streak. Tap a box such as **Marked Hard** to study those cards.'],
      tour: [{ at: '#/progress', target: 'main .deck[href="#/cards/start/new"]', title: 'Your progress', text: 'Tap a box to study those cards. Each set is listed below.' }]
    },
    {
      id: 'sheets', title: 'Print a study sheet', summary: 'Two columns, for teaching or rounds',
      body: [
        { steps: ['Open **Study sheets** in the menu.', 'Choose the sets, or one topic.', 'Tap **Print or save as PDF**.'] },
        'Choose a set or topic first. All sets together make a very long document.'
      ],
      tour: [{ at: '#/sheets', target: '#scat', title: 'Choose what to print', text: 'Pick a set above or one topic here, then print it or save it as a PDF.' }]
    }
  ]
};
