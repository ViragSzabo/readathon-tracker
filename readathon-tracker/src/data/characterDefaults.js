export const CHARACTER_AVATAR_OPTIONS = [
  '🧝‍♀️', '🧙‍♀️', '🦉', '⚔️', '📜', '🕯️',
  '🎓', '🌹', '🥀', '🐉', '👑', '🦊',
  '🫖', '🐈', '🌿', '🔮', '⏳', '🧭',
  '✒️', '📚', '✨', '🌙', '🗝️', '🛡️'
];

export const SHELF_OUTCOME_OPTIONS = [
  { id: 'undecided', label: 'Undecided', badge: '📦 On Shelf', style: 'bg-[#FAF6F0] text-[#5C4D43] border-[#E6DCCB]' },
  { id: 'keep', label: 'Keep Forever', badge: '💖 Keep Forever', style: 'bg-[#EDF3F0] text-[#1E3A2F] border-[#2E6F40]/30' },
  { id: 'gift', label: 'Gift / Donate', badge: '🎁 Gift / Donate', style: 'bg-[#FAF4E4] text-[#7C5229] border-[#C59B27]/40' },
  { id: 'sell', label: 'Sell / Trade', badge: '🏷️ Sell / Trade', style: 'bg-[#F9EFF1] text-[#8B3A4A] border-[#8B3A4A]/30' },
  { id: 'digital', label: 'Library / Digital', badge: '📱 Library / Digital', style: 'bg-[#EEF1F6] text-[#2B3A55] border-[#2B3A55]/30' }
];

export function createDefaultCharacters(travelerName = 'Traveler') {
  return {
    oyay: {
      realmKey: 'oyay',
      challengeName: 'Once Upon A Year',
      name: travelerName || 'The Wayfarer',
      title: 'Guild Adventurer of the Realm',
      avatar: '🧭',
      accent: '#1E3A2F',
      specialty: 'Herald’s Call • Spurriers • Village Readers',
      bio: 'A storybook traveler charting volumes and seasons, gathering Realm Points and Guild Tokens one chapter at a time.'
    },
    romanceopoly: {
      realmKey: 'romanceopoly',
      challengeName: 'Romanceopoly 2027',
      name: 'Lady Aurelia Vance',
      title: 'Honors Candidate, Class of 2027',
      avatar: '🎓',
      accent: '#8B3A4A',
      specialty: 'Candlelit Seminars & Society Debates',
      bio: 'Navigating secret stacks, midnight society trials, and campus rivalries in pursuit of Valedictorian honors.'
    },
    probablyReading: {
      realmKey: 'probablyReading',
      challengeName: 'Probably Reading Challenge',
      name: 'Pippa Finch',
      title: 'Keeper of the Brass Trinket Tin',
      avatar: '🦉',
      accent: '#7C5229',
      specialty: 'Star Cards & Book Pass Alchemy',
      bio: 'A curious magpie of stories who collects miniature brass charms, enamel pins, and gold stars from every closed chapter.'
    },
    cosyWhimsathon: {
      realmKey: 'cosyWhimsathon',
      challengeName: 'A Cosy Whimsathon 2027',
      name: 'Sage Rowan',
      title: 'Retired Kingdom Mage & Bookseller',
      avatar: '🫖',
      accent: '#2E6F40',
      specialty: 'Hearth Tea, Herbs & Dusty Tomes',
      bio: 'Freed from royal service, restoring Whimsimere’s crooked old bookshop alongside Fionn, Xania, Lore the ginger cat, and a certain theatrical alchemist.'
    },
    readYourBookshelf: {
      realmKey: 'readYourBookshelf',
      challengeName: '2027 Read Your Bookshelf',
      name: 'Clarissa Quill',
      title: 'Grand Lexicographer of the Stacks',
      avatar: '✒️',
      accent: '#5B2C4A',
      specialty: 'Alliteration, Syntax & Title Puzzles',
      bio: 'Decodes hidden grammar clues across spine titles to unlock the oldest unread volumes waiting on her home shelves.'
    },
    journeyThroughTime: {
      realmKey: 'journeyThroughTime',
      challengeName: '2027 Journey Through Time',
      name: 'Captain Evelyn Mercer',
      title: 'Chrononaut & Era Archivist',
      avatar: '⏳',
      accent: '#2B3A55',
      specialty: 'Cross-Century Expeditions',
      bio: 'Steps between rival centuries—from Tudor courts to the Apollo space race—collecting historical field notes every month.'
    }
  };
}