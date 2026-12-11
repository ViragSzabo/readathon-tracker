export const INITIAL_CLUBS = [
  {
    id: 'club-grave-diggers',
    name: 'Grave Diggers',
    icon: '🪦',
    color: '#5B2C4A',
    description: 'Dark romance, dangerous love interests & forbidden shadows.',
    prompts: [
      { id: 'gd-1', text: 'Read a horror or slasher romance, or one where the love interest is a serial killer.', bookId: null },
      { id: 'gd-2', text: 'Read a mafia, cartel, or crime family romance.', bookId: null },
      { id: 'gd-3', text: 'Read a romance with obsession or a stalker love interest.', bookId: null },
      { id: 'gd-4', text: 'Read a captive or kidnapping romance.', bookId: null }
    ]
  },
  {
    id: 'club-stargazers',
    name: 'Stargazers',
    icon: '🚀',
    color: '#2B3A55',
    description: 'Space operas, cyborgs & love at the end of the world.',
    prompts: [
      { id: 'sg-1', text: 'Read a space opera romance or one set in space or on another planet.', bookId: null },
      { id: 'sg-2', text: 'Read a romance with a cyborg.', bookId: null },
      { id: 'sg-3', text: 'Read a dystopian or post-apocalyptic romance.', bookId: null },
      { id: 'sg-4', text: 'Read a sci-fi romance where a main character is pulled from Earth to another world (abduction, portal, or crash landing).', bookId: null }
    ]
  },
  {
    id: 'club-tea-society',
    name: 'Tea Society',
    icon: '🍵',
    color: '#8B6F47',
    description: 'Low stakes, warm drinks & cozy comfort reads.',
    prompts: [
      { id: 'ts-1', text: 'Read a low-angst or closed-door romance.', bookId: null },
      { id: 'ts-2', text: 'Read a romance set in a bookshop, bakery, or café.', bookId: null },
      { id: 'ts-3', text: 'Read a romance where a main character knits, sews, quilts, or does another craft.', bookId: null },
      { id: 'ts-4', text: 'Read a cozy fantasy or cozy paranormal romance.', bookId: null }
    ]
  },
  {
    id: 'club-zine',
    name: 'Zine Club',
    icon: '🎨',
    color: '#C57B27',
    description: 'Indie romance found through art, small presses & unconventional picks.',
    prompts: [
      { id: 'zc-1', text: 'Read an indie romance you bought because of its character art.', bookId: null },
      { id: 'zc-2', text: 'Read a romance from a small or indie press.', bookId: null },
      { id: 'zc-3', text: "Read an indie romance in a genre or trope you don't read often.", bookId: null },
      { id: 'zc-4', text: 'Read an indie romance with more than one author.', bookId: null }
    ]
  }
];