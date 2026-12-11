import { INITIAL_CLUBS } from "../config/club";
import { INITIAL_EVENTS } from "../config/event";

/**
 * Generates the initial state pre-populated with all 26 books from the user's
 * Once Upon A Year Volume 1 progress (80 points, 18 tokens, 26/36 main quests).
 */
export function createInitialState() {
  const books = {
    'bk-1': { id: 'bk-1', title: 'Midwinter Murder', author: 'Agatha Christie', status: 'completed', pages: 272, rating: 4, tag: 'Mystery', color: '#2B3A55', notes: 'Winter mystery set during snowy holidays.' },
    'bk-2': { id: 'bk-2', title: 'Osmosis III.', author: '', status: 'completed', pages: 220, rating: 4, tag: 'Dual POV', color: '#5B2C4A', notes: '' },
    'bk-3': { id: 'bk-3', title: 'Geronimo Stilton I.', author: 'Elisabetta Dami', status: 'completed', pages: 128, rating: 4, tag: 'Rolled D6 = 1 (100+ pgs)', color: '#C57B27', notes: 'Rolled 1 on D6 -> 100+ page requirement.' },
    'bk-4': { id: 'bk-4', title: 'The Apple Pie Ice Cream Parlor', author: '', status: 'completed', pages: 280, rating: 4, tag: 'Gifted Book', color: '#8B3A4A', notes: 'Gifted read!' },
    'bk-5': { id: 'bk-5', title: 'Villains Are Destined to Die III.', author: 'Gwon Gyeoeul / SUOL', status: 'completed', pages: 260, rating: 5, tag: 'Manhwa', color: '#5B2C4A', notes: 'Stand-out otome isekai world building.' },
    'bk-6': { id: 'bk-6', title: 'Heartstopper VI.', author: 'Alice Oseman', status: 'completed', pages: 320, rating: 5, tag: 'Graphic Novel', color: '#2B547E', notes: 'Found family & heartfelt friendship.' },
    'bk-7': { id: 'bk-7', title: 'X-Day 1', author: 'Setona Mizushiro', status: 'completed', pages: 192, rating: 4, tag: 'Manga', color: '#2E6F40', notes: 'Flowers & leaves on cover.' },
    'bk-8': { id: 'bk-8', title: 'Before the coffee gets cold', author: 'Toshikazu Kawaguchi', status: 'completed', pages: 213, rating: 5, tag: 'Japanese Lit', color: '#7C5229', notes: 'Second chances and bittersweet fresh starts.' },
    'bk-9': { id: 'bk-9', title: 'Harry Potter and the Half-Blood Prince', author: 'J.K. Rowling', status: 'completed', pages: 607, rating: 5, tag: 'Fantasy', color: '#1E3A2F', notes: 'Herbology greenhouses, mandrakes & potion ingredients.' },
    'bk-10': { id: 'bk-10', title: 'Le Petit Prince', author: 'Antoine de Saint-Exupéry', status: 'completed', pages: 96, rating: 5, tag: 'French Edition', color: '#3B4D6B', notes: 'Read in French!' },
    'bk-11': { id: 'bk-11', title: 'The Little Prince', author: 'Antoine de Saint-Exupéry', status: 'completed', pages: 96, rating: 5, tag: 'English Edition', color: '#C59B27', notes: '' },
    'bk-12': { id: 'bk-12', title: 'Il Piccolo Principe', author: 'Antoine de Saint-Exupéry', status: 'completed', pages: 96, rating: 5, tag: 'Italian Edition', color: '#2E6F40', notes: 'Read in Italian — beginning a journey across planets.' },
    'bk-13': { id: 'bk-13', title: 'Nemo', author: '', status: 'completed', pages: 160, rating: 4, tag: 'Creature Cover', color: '#2B547E', notes: '' },
    'bk-14': { id: 'bk-14', title: 'Villains is Meant to Die IV.', author: 'Gwon Gyeoeul / SUOL', status: 'completed', pages: 264, rating: 5, tag: 'Manhwa', color: '#1E3A2F', notes: 'Forest hunting grounds arc.' },
    'bk-15': { id: 'bk-15', title: 'Beauty and the Beast', author: '', status: 'completed', pages: 180, rating: 4, tag: 'Fairytale', color: '#8B3A4A', notes: 'Discovering the secret of the enchanted castle.' },
    'bk-16': { id: 'bk-16', title: 'A Magical Girl Retires', author: 'Park Seolyeon', status: 'completed', pages: 176, rating: 4, tag: 'Korean Fantasy', color: '#5B2C4A', notes: '' },
    'bk-17': { id: 'bk-17', title: 'The Poetry of Emily Dickinson', author: 'Emily Dickinson', status: 'completed', pages: 240, rating: 4, tag: 'Poetry', color: '#4A5D4E', notes: 'Outside usual genre!' },
    'bk-18': { id: 'bk-18', title: 'Hamupipoke', author: '', status: 'completed', pages: 140, rating: 4, tag: 'Hungarian', color: '#8B3A4A', notes: 'One-word title (Cinderella in Hungarian).' },
    'bk-19': { id: 'bk-19', title: 'Janos vitez', author: 'Sándor Petőfi', status: 'completed', pages: 150, rating: 5, tag: 'Hungarian Classic', color: '#7C5229', notes: 'Epic journey on foot.' },
    'bk-20': { id: 'bk-20', title: 'Anne Frank Diary', author: 'Anne Frank', status: 'completed', pages: 283, rating: 5, tag: 'Memoir / NL', color: '#1E3A2F', notes: 'Green/brown checkered cover.' },
    'bk-21': { id: 'bk-21', title: 'Sweet Anne', author: '', status: 'completed', pages: 230, rating: 4, tag: 'Autumn Cover', color: '#9A5B25', notes: '' },
    'bk-22': { id: 'bk-22', title: 'Killers of the Flower Moon', author: 'David Grann', status: 'completed', pages: 352, rating: 5, tag: 'Non-Fiction Saga', color: '#7C5229', notes: 'Generational Osage family history.' },
    'bk-23': { id: 'bk-23', title: 'Lips Touch', author: 'Laini Taylor', status: 'completed', pages: 261, rating: 4, tag: 'Folklore', color: '#8B3A4A', notes: 'Three tales inspired by folklore and myth.' },
    'bk-24': { id: 'bk-24', title: 'Wuthering Heights', author: 'Emily Brontë', status: 'completed', pages: 416, rating: 4, tag: 'Gothic Classic', color: '#2B3A55', notes: 'Haunting moors & spectral appearances.' },
    'bk-25': { id: 'bk-25', title: 'An Old-Fashioned Girl', author: 'Louisa May Alcott', status: 'completed', pages: 320, rating: 4, tag: 'Classic', color: '#6B2D3E', notes: 'Polly Milton finding her resilience and strength.' },
    'bk-26': { id: 'bk-26', title: 'Murder at the Grand Hotel', author: '', status: 'completed', pages: 304, rating: 4, tag: 'Historical Mystery', color: '#7C5229', notes: '' }
  };

  return {
    books,
    oyay: {
      travelerName: 'Traveler',
      yearBookGoal: 40,
      roles: [
        {
          id: 'role-herald',
          name: "Herald's Call",
          icon: '📯',
          active: true,
          lore: "The Storyteller speaks, and the Herald carries the word. Select this role to receive word when something new has been added to the Realm's record — new videos, premieres, and streams alike."
        },
        {
          id: 'role-spurriers',
          name: 'Spurriers',
          icon: '🏇',
          active: true,
          lore: 'The Arena welcomes those who read best in company. Select this role to join the Spurriers — access the sprint channels and receive notice when the next race is called.'
        },
        {
          id: 'role-village',
          name: 'Village Readers',
          icon: '🏘️',
          active: true,
          lore: 'The Village Read gathers travelers around a single story, one Chapter at a time. Select this role to join the reading circle — cast your vote for the next book, receive notices when submissions open, and find your way to the discussion when the season turns.'
        }
      ],
      volumes: [
        {
          id: 'vol-1',
          title: 'Volume 1: The Book of Beginnings',
          subtitle: 'Every story begins with a single page.',
          chapters: [
            {
              id: 'vol1-ch1',
              number: 1,
              title: 'Chapter 1: Once Upon a Time',
              season: 'Winter',
              icon: '❄️',
              accent: '#2B547E',
              coreQuests: [
                { id: 'c1-core-1', prompt: 'A mystery or thriller set during winter.', points: 4, bookId: 'bk-1' },
                { id: 'c1-core-2', prompt: 'A book with dual POV.', points: 4, bookId: 'bk-2' },
                { id: 'c1-core-3', prompt: 'Roll a D6 × 100 & read a book with at least that many pages.', points: 4, bookId: 'bk-3', diceRoll: 1 },
                { id: 'c1-core-4', prompt: 'A book you were gifted.', points: 4, bookId: 'bk-4' },
                { id: 'c1-core-5', prompt: 'A book with an immersive setting or stand-out world building.', points: 4, bookId: 'bk-5' }
              ],
              companionQuests: [
                { id: 'c1-comp-1', prompt: 'A book featuring friendship or found family.', tokens: 3, bookId: 'bk-6' },
                { id: 'c1-comp-2', prompt: 'A book that is at least 75% blue on the cover.', tokens: 3, bookId: null },
                { id: 'c1-comp-3', prompt: 'A graphic novel or manga you can finish in one sitting.', tokens: 3, bookId: null },
                { id: 'c1-comp-4', prompt: 'A book that includes a cafe, tavern, or bookshop.', tokens: 3, bookId: null }
              ],
              bonusTitle: "The Storyteller's Feast & Winter Side Stories",
              bonusQuests: [
                { id: 'c1-b-1', label: 'The Secret Gift', prompt: 'A book recommended by a fellow traveler or wrapped in mystery.', points: 2, tokens: 0, bookId: null },
                { id: 'c1-b-2', label: 'Candlelight Tales', prompt: 'A novella, short story collection, or cosy tale read by candlelight.', points: 2, tokens: 0, bookId: null },
                { id: 'c1-b-3', label: 'Snowbound', prompt: 'A story set in an isolated, remote, or snowed-in location.', points: 2, tokens: 0, bookId: null },
                { id: 'c1-b-4', label: 'Shared Feast', prompt: 'A book featuring memorable baking, tea, or celebratory feasts.', points: 2, tokens: 0, bookId: null },
                { id: 'c1-b-5', label: 'The Star Above', prompt: 'A book with stars, constellations, or winter night skies on the cover.', points: 2, tokens: 0, bookId: null },
                { id: 'c1-b-6', label: 'Cozy Fire', prompt: 'A comfort read or re-read that feels like sitting by a warm hearth.', points: 2, tokens: 0, bookId: null },
                { id: 'c1-m-1', label: 'January Side Story', prompt: 'First book of a brand-new series or year.', points: 0, tokens: 1, bookId: null },
                { id: 'c1-m-2', label: 'February Side Story', prompt: 'A story centered on letters, devotion, or heartfelt bonds.', points: 0, tokens: 1, bookId: null },
                { id: 'c1-m-3', label: 'March Side Story', prompt: 'A tale of thawing frost, awakening magic, or threshold crossings.', points: 0, tokens: 1, bookId: null }
              ]
            },
            {
              id: 'vol1-ch2',
              number: 2,
              title: 'Chapter 2: Call to Adventure',
              season: 'Spring',
              icon: '🌿',
              accent: '#2E6F40',
              coreQuests: [
                { id: 'c2-core-1', prompt: 'A book with flowers, leaves, or greenery on the cover.', points: 4, bookId: 'bk-7' },
                { id: 'c2-core-2', prompt: 'A story about a fresh start, new beginnings, or 2nd chances.', points: 4, bookId: 'bk-8' },
                { id: 'c2-core-3', prompt: 'A book that has plants, garden, or farming elements.', points: 4, bookId: 'bk-9' },
                { id: 'c2-core-4', prompt: 'A translated work or book set in another country from the one you currently live in.', points: 4, bookId: 'bk-10' },
                { id: 'c2-core-5', prompt: 'A new to you author or debut novel.', points: 4, bookId: 'bk-11' }
              ],
              companionQuests: [
                { id: 'c2-comp-1', prompt: 'A book with the word garden, seed, or bloom in the title.', tokens: 3, bookId: null },
                { id: 'c2-comp-2', prompt: 'A book where the Main Character begins a journey.', tokens: 3, bookId: 'bk-12' },
                { id: 'c2-comp-3', prompt: 'A book published in the last 90 days.', tokens: 3, bookId: null },
                { id: 'c2-comp-4', prompt: 'A book with a map.', tokens: 3, bookId: null }
              ],
              bonusTitle: 'The Festival of the Open Road & Spring Side Stories',
              bonusQuests: [
                { id: 'c2-b-1', label: 'Bramblewake', prompt: 'A story where paths tangle or wild nature reclaims the road.', points: 2, tokens: 0, bookId: null },
                { id: 'c2-b-2', label: 'Hearthsong Crossing', prompt: 'Crossing a river, border, or portal into the unknown.', points: 2, tokens: 0, bookId: null },
                { id: 'c2-b-3', label: 'Greenveil Hollow', prompt: 'A story set in a lush valley, meadow, or countryside.', points: 2, tokens: 0, bookId: null },
                { id: 'c2-b-4', label: 'Thistledown Square', prompt: 'A lively market, festival, or bustling town square scene.', points: 2, tokens: 0, bookId: null },
                { id: 'c2-b-5', label: "Wayfarer's Knot", prompt: 'An unlikely traveling companion joins the quest.', points: 2, tokens: 0, bookId: null },
                { id: 'c2-b-6', label: 'Larkswell', prompt: 'A hopeful dawn, morning ritual, or uplifting turning point.', points: 2, tokens: 0, bookId: null },
                { id: 'c2-m-1', label: 'April Side Story', prompt: 'April showers — a book with rain, storms, or emotional catharsis.', points: 0, tokens: 1, bookId: null },
                { id: 'c2-m-2', label: 'May Side Story', prompt: 'May blossoms — a colourful cover or vibrant spring setting.', points: 0, tokens: 1, bookId: null },
                { id: 'c2-m-3', label: 'June Side Story', prompt: 'Midsummer threshold — a road trip or sunlit expedition.', points: 0, tokens: 1, bookId: null }
              ]
            },
            {
              id: 'vol1-ch3',
              number: 3,
              title: 'Chapter 3: Into Greywood Forest',
              season: 'Summer',
              icon: '🌲',
              accent: '#1E3A2F',
              coreQuests: [
                { id: 'c3-core-1', prompt: 'A book with a creature, animal, or beast on the cover.', points: 4, bookId: 'bk-13' },
                { id: 'c3-core-2', prompt: 'A book set in or featuring a forest, jungle, or wilderness.', points: 4, bookId: 'bk-14' },
                { id: 'c3-core-3', prompt: 'A book where a character discovers a secret.', points: 4, bookId: 'bk-15' },
                { id: 'c3-core-4', prompt: 'A book with magic or magical elements.', points: 4, bookId: 'bk-16' },
                { id: 'c3-core-5', prompt: 'A book outside your usual genre.', points: 4, bookId: 'bk-17' }
              ],
              companionQuests: [
                { id: 'c3-comp-1', prompt: 'A book with a one-word title.', tokens: 3, bookId: 'bk-18' },
                { id: 'c3-comp-2', prompt: 'A book featuring a journey on foot.', tokens: 3, bookId: 'bk-19' },
                { id: 'c3-comp-3', prompt: 'A book you chose based on its first line alone.', tokens: 3, bookId: null },
                { id: 'c3-comp-4', prompt: 'A book with green, black, or brown on the cover.', tokens: 3, bookId: 'bk-20' }
              ],
              bonusTitle: 'Midsummer Revel & Summer Side Stories',
              bonusQuests: [
                { id: 'c3-b-1', label: 'Fairy Ring', prompt: 'A story featuring fae, spirits, or enchanted woodland rules.', points: 2, tokens: 0, bookId: null },
                { id: 'c3-b-2', label: "Trickster's Cap", prompt: 'A clever heist, mischief-maker, or unreliable narrator.', points: 2, tokens: 0, bookId: null },
                { id: 'c3-b-3', label: "Bard's Circle", prompt: 'Music, poetry, theatre, or storytelling woven into the plot.', points: 2, tokens: 0, bookId: null },
                { id: 'c3-b-4', label: 'Lanterns After Dark', prompt: 'A nocturnal adventure or glowing lights in the dark.', points: 2, tokens: 0, bookId: null },
                { id: 'c3-b-5', label: 'Longest Night', prompt: 'Staying up late to finish a page-turner in one rush.', points: 2, tokens: 0, bookId: null },
                { id: 'c3-b-6', label: "Fairy's Pick", prompt: 'Roll a die or pick randomly from your unread shelf.', points: 2, tokens: 0, bookId: null },
                { id: 'c3-m-1', label: 'July Side Story', prompt: 'High summer sun — an oceanic, coastal, or sun-drenched tale.', points: 0, tokens: 1, bookId: null },
                { id: 'c3-m-2', label: 'August Side Story', prompt: 'Starfall nights — a story of wishes, fate, or prophecy.', points: 0, tokens: 1, bookId: null },
                { id: 'c3-m-3', label: 'September Side Story', prompt: 'Edge of the woods — transitioning from summer into autumn.', points: 0, tokens: 1, bookId: null }
              ]
            },
            {
              id: 'vol1-ch4',
              number: 4,
              title: 'Chapter 4: Trials & Triumphs',
              season: 'Autumn',
              icon: '🍂',
              accent: '#8B3A4A',
              coreQuests: [
                { id: 'c4-core-1', prompt: 'A book with autumn colours (red, orange, brown, or gold) on the cover.', points: 4, bookId: 'bk-21' },
                { id: 'c4-core-2', prompt: 'A family saga or generational story.', points: 4, bookId: 'bk-22' },
                { id: 'c4-core-3', prompt: 'A book inspired by folklore, myth, or legends.', points: 4, bookId: 'bk-23' },
                { id: 'c4-core-4', prompt: 'A book with paranormal elements.', points: 4, bookId: 'bk-24' },
                { id: 'c4-core-5', prompt: 'A book where a character finds their strength.', points: 4, bookId: 'bk-25' }
              ],
              companionQuests: [
                { id: 'c4-comp-1', prompt: 'A book with skulls, bones, spiders, or birds on the cover.', tokens: 3, bookId: null },
                { id: 'c4-comp-2', prompt: 'A book set in a small town or village.', tokens: 3, bookId: null },
                { id: 'c4-comp-3', prompt: 'A historical fiction novel.', tokens: 3, bookId: 'bk-26' },
                { id: 'c4-comp-4', prompt: 'A cosy fantasy or romance.', tokens: 3, bookId: null }
              ],
              bonusTitle: 'The Harvest Crown & Autumn Side Stories',
              bonusQuests: [
                { id: 'c4-b-1', label: 'Amber Hearth', prompt: 'A story featuring warm candlelit interiors or autumn tea.', points: 2, tokens: 0, bookId: null },
                { id: 'c4-b-2', label: 'Gilded Crown', prompt: 'A story of hard-won victory, royalty, or crowning triumph.', points: 2, tokens: 0, bookId: null },
                { id: 'c4-m-1', label: 'October Side Story', prompt: 'Spooky season — shadows, mysteries, or gothic atmosphere.', points: 0, tokens: 1, bookId: null },
                { id: 'c4-m-2', label: 'November Side Story', prompt: 'Gratitude & kin — a story honoring memory, legacy, or loyalty.', points: 0, tokens: 1, bookId: null },
                { id: 'c4-m-3', label: 'December Side Story', prompt: 'Final chapter of the year — tying loose ends together.', points: 0, tokens: 1, bookId: null }
              ]
            }
          ]
        },
        {
          id: 'vol-2',
          title: 'Volume II: Bellwick Library',
          subtitle: 'Uncover the mystery at Bellwick, one chapter at a time.',
          prologueTitle: 'The Volume Begins — Bellwick Library',
          prologue: `The Volume Begins
A new year opens on the mystery of Bellwick Library, where the Librarian is frozen in place and the Travelers are asked to discover what happened.

Prologue: Bellwick Library
After a storm, the library is silent, its doors shut and its shelves in disarray. Villagers report a motionless Librarian and a fleeting figure among the stacks; fear leads them to abandon the place.

A Letter from Rowan Valeheart
Rowan reports that Bellwick has failed to answer a book request and sends the Travelers to investigate, entering through a window if necessary.`,
          chapters: [
            {
              id: 'vol2-ch1',
              number: 1,
              title: 'Chapter One: Sweetbriar Stacks',
              season: 'January to March',
              subtitle: 'Romantics Wing',
              icon: '🌹',
              accent: '#C59B27',
              lore: `Travelers climb through a rain-swollen window into Bellwick Library, finding its shelves overturned and its Librarian motionless. In the Romantics Wing, wild roses cover the stacks while a piano repeats the same unfinished melody.

A translucent figure, later called Beloved, tends to a page. Her dress is made of handwritten strips repeating “my beloved,” yet she cannot remember her own name.

Between the Lines, Travelers search for books that echo the mystery: ways in, missing information, correspondence, matching initials, and stories rooted in one setting. Further into the wing, rose-thorn notes point toward books that are well-loved, oddly paginated, short enough for one sitting, or unexpectedly affecting.`,
              coreQuests: [
                { id: 'v2-c1-core-1', prompt: 'Point of Entry: Read a book with a door or window on the cover or in the title.', points: 5, bookId: null },
                { id: 'v2-c1-core-2', prompt: 'The Missing Piece: Read a book where a character is missing an important piece of information.', points: 5, bookId: null },
                { id: 'v2-c1-core-3', prompt: 'Return to Sender: Read a book with handwriting, a letter, or correspondence featured on the cover, or as a meaningful part of the story.', points: 5, bookId: null },
                { id: 'v2-c1-core-4', prompt: 'Matching Letters: Read a book by an author whose first or last name starts with the same letter as yours.', points: 5, bookId: null },
                { id: 'v2-c1-core-5', prompt: 'A Single Setting: Read a book that takes place almost entirely (roughly 80% or more) in one setting.', points: 5, bookId: null }
              ],
              companionQuests: [
                { id: 'v2-c1-comp-1', prompt: 'Well-Loved: Read a secondhand or borrowed book.', tokens: 3, bookId: null },
                { id: 'v2-c1-comp-2', prompt: 'Odd One Out: Read a book with an odd number of pages (go by the last numbered page in your edition).', tokens: 3, bookId: null },
                { id: 'v2-c1-comp-3', prompt: 'One Sitting: Read a book short enough to finish in a single sitting.', tokens: 3, bookId: null },
                { id: 'v2-c1-comp-4', prompt: "More Than You Bargained For: Read a book that caused a reaction you weren't prepared for.", tokens: 3, bookId: null }
              ],
              bonusTitle: 'Small Kindnesses',
              bonusQuests: []
            }
          ]
        }
      ]
    },
    romanceopoly: {
      major: 'Ruinous Arts',
      minor: 'Current Affairs',
      pawnPosition: 0,
      pawnEmoji: '🎓',
      spaceData: {},
      clubs: INITIAL_CLUBS,
      events: INITIAL_EVENTS,
      monthlyStudy: [
        { id: 'study-1', month: 'January', prompt: 'Read a slow burn romance.', bookId: null },
        { id: 'study-2', month: 'February', prompt: 'Read a friends to lovers romance.', bookId: null },
        { id: 'study-3', month: 'March', prompt: 'Read a grumpy/sunshine romance.', bookId: null },
        { id: 'study-4', month: 'April', prompt: 'Read a forbidden romance (best friend\'s sibling, rival families, or anyone off-limits).', bookId: null },
        { id: 'study-5', month: 'May', prompt: "Read a romance that's been adapted for film or TV.", bookId: null },
        { id: 'study-6', month: 'June', prompt: 'Read a queer romance.', bookId: null },
        { id: 'study-7', month: 'July', prompt: 'Read a vacation or adventure romance.', bookId: null },
        { id: 'study-8', month: 'August', prompt: 'Read a why choose romance.', bookId: null },
        { id: 'study-9', month: 'September', prompt: 'Read a romance set at a school, college or academy.', bookId: null },
        { id: 'study-10', month: 'October', prompt: 'Read a vampire romance.', bookId: null },
        { id: 'study-11', month: 'November', prompt: 'Read a neighbors or roommates romance.', bookId: null },
        { id: 'study-12', month: 'December', prompt: 'Read a romance that started as fanfic.', bookId: null }
      ]
    }
  };
}