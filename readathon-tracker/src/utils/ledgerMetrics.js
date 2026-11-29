import {
  PROBABLY_READING_CHAPTERS,
  COSY_WHIMSATHON_MONTHS,
  READ_YOUR_BOOKSHELF_PROMPTS,
  JOURNEY_THROUGH_TIME_MONTHS
} from '../data/partyChallengesData';

export function calculateOyayStats(ledger) {
  let totalPoints = 0;
  let totalTokens = 0;
  let mainCompleted = 0;
  let mainTotal = 0;
  let bonusCompleted = 0;
  const assignedBookIds = new Set();

  ledger.oyay.volumes.forEach((vol) => {
    vol.chapters.forEach((ch) => {
      ch.coreQuests.forEach((q) => {
        mainTotal += 1;
        if (q.bookId && ledger.books[q.bookId]) {
          assignedBookIds.add(q.bookId);
          if (ledger.books[q.bookId].status === 'completed') {
            totalPoints += Number(q.points || 0);
            mainCompleted += 1;
          }
        }
      });

      ch.companionQuests.forEach((q) => {
        mainTotal += 1;
        if (q.bookId && ledger.books[q.bookId]) {
          assignedBookIds.add(q.bookId);
          if (ledger.books[q.bookId].status === 'completed') {
            totalTokens += Number(q.tokens || 0);
            mainCompleted += 1;
          }
        }
      });

      (ch.bonusQuests || []).forEach((q) => {
        if (q.bookId && ledger.books[q.bookId]) {
          assignedBookIds.add(q.bookId);
          if (ledger.books[q.bookId].status === 'completed') {
            totalPoints += Number(q.points || 0);
            totalTokens += Number(q.tokens || 0);
            bonusCompleted += 1;
          }
        }
      });
    });
  });

  return {
    totalPoints,
    totalTokens,
    mainCompleted,
    mainTotal,
    bonusCompleted,
    booksLogged: assignedBookIds.size
  };
}

export function calculateRomanceopolyStats(romanceopolySpaces, ledger) {
  const academicCompleted = romanceopolySpaces.filter(
    (sp) => sp.bookId && ledger.books[sp.bookId]?.status === 'completed'
  ).length;

  const completedClubs = ledger.romanceopoly.clubs.filter((club) =>
    club.prompts.every((p) => p.bookId && ledger.books[p.bookId]?.status === 'completed')
  );

  const completedEvents = ledger.romanceopoly.events.filter((evt) =>
    evt.prompts.every((p) => p.bookId && ledger.books[p.bookId]?.status === 'completed')
  );

  const monthlyCompleted = ledger.romanceopoly.monthlyStudy.filter(
    (m) => m.bookId && ledger.books[m.bookId]?.status === 'completed'
  ).length;

  const hasDegree = academicCompleted >= 20;
  const hasDeansList = hasDegree && completedClubs.length >= 1;
  const hasValedictorian = hasDegree && completedClubs.length >= 1 && completedEvents.length >= 1;

  const achievements = [
    {
      id: 'ach-degree',
      title: 'Romanceopoly Degree',
      icon: '🎓',
      desc: 'Complete all 20 Academic Board prompts.',
      unlocked: hasDegree,
      progress: `${academicCompleted}/20`
    },
    {
      id: 'ach-deans',
      title: "Dean's List",
      icon: '📜',
      desc: 'Earn your Degree + complete 1 Campus Club.',
      unlocked: hasDeansList,
      progress: hasDegree ? `${completedClubs.length}/1 Club` : 'Requires Degree'
    },
    {
      id: 'ach-valedictorian',
      title: 'Valedictorian',
      icon: '🏆',
      desc: 'Earn your Degree + 1 Club + 1 Seasonal Event.',
      unlocked: hasValedictorian,
      progress: hasDeansList ? `${completedEvents.length}/1 Event` : "Requires Dean's List"
    },
    {
      id: 'ach-varsity',
      title: 'Varsity Letter',
      icon: '🏅',
      desc: 'Complete any 1 Seasonal Sports League Event.',
      unlocked: completedEvents.length >= 1,
      progress: `${Math.min(completedEvents.length, 1)}/1 Event`
    },
    {
      id: 'ach-captain',
      title: 'Cross-Season Captain',
      icon: '⚡',
      desc: 'Complete 2 or more Seasonal Events.',
      unlocked: completedEvents.length >= 2,
      progress: `${Math.min(completedEvents.length, 2)}/2 Events`
    },
    {
      id: 'ach-mvp',
      title: 'Hallroom MVP',
      icon: '👑',
      desc: 'Sweep all 4 Seasonal Sports League Events.',
      unlocked: completedEvents.length >= 4,
      progress: `${completedEvents.length}/4 Events`
    },
    {
      id: 'ach-honorary',
      title: 'Honorary Club Member',
      icon: '🏛️',
      desc: 'Complete all 4 prompts in any Campus Club.',
      unlocked: completedClubs.length >= 1,
      progress: `${Math.min(completedClubs.length, 1)}/1 Club`
    },
    {
      id: 'ach-powerhouse',
      title: 'Extracurricular Powerhouse',
      icon: '🌟',
      desc: 'Complete 2 or more Campus Clubs.',
      unlocked: completedClubs.length >= 2,
      progress: `${Math.min(completedClubs.length, 2)}/2 Clubs`
    },
    {
      id: 'ach-legend',
      title: 'Student Union Legend',
      icon: '🦉',
      desc: 'Master all 4 Campus Clubs.',
      unlocked: completedClubs.length >= 4,
      progress: `${completedClubs.length}/4 Clubs`
    }
  ];

  return {
    academicCompleted,
    completedClubsCount: completedClubs.length,
    completedEventsCount: completedEvents.length,
    monthlyCompleted,
    achievements
  };
}

export function calculateProbablyReadingStats(ledger) {
  const slots = ledger.probablyReading?.slots || {};
  let goldStars = 0;
  let assignedCount = 0;
  const closedChapters = [];
  const bookUsageCounts = {};

  PROBABLY_READING_CHAPTERS.forEach((ch) => {
    let chDone = 0;
    ch.prompts.forEach((p) => {
      const bookId = slots[p.id];
      if (bookId && ledger.books[bookId]) {
        assignedCount += 1;
        bookUsageCounts[bookId] = (bookUsageCounts[bookId] || 0) + 1;
        if (ledger.books[bookId].status === 'completed') {
          goldStars += 1;
          chDone += 1;
        }
      }
    });

    if (chDone === ch.prompts.length) {
      closedChapters.push({
        chapterId: ch.id,
        chapterNumber: ch.number,
        chapterTitle: ch.title,
        ...ch.trinket
      });
    }
  });

  // Rule: Each book assigned to >1 prompt in this challenge consumes 1 Pass
  const passesUsed = Object.values(bookUsageCounts).filter((count) => count > 1).length;
  // Rule: Start with 5 passes, +1 bonus pass for every 5 completed prompts
  const bonusPassesEarned = Math.floor(goldStars / 5);
  const totalPassesAllowance = 5 + bonusPassesEarned;
  const passesRemaining = Math.max(0, totalPassesAllowance - passesUsed);

  return {
    goldStars,
    totalPrompts: 70,
    assignedCount,
    closedChapters,
    trinketsCount: closedChapters.length,
    isChallengeComplete: closedChapters.length >= 1,
    passesUsed,
    bonusPassesEarned,
    passesRemaining,
    bookUsageCounts
  };
}

export function calculateCosyWhimsathonStats(ledger) {
  const months = ledger.cosyWhimsathon?.months || {};
  let monthsCompleted = 0;
  let totalPromptsCompleted = 0;

  COSY_WHIMSATHON_MONTHS.forEach((m) => {
    const entry = months[m.id] || {};
    const aDone = entry.pathABookId && ledger.books[entry.pathABookId]?.status === 'completed';
    const bDone = entry.pathBBookId && ledger.books[entry.pathBBookId]?.status === 'completed';
    if (aDone) totalPromptsCompleted += 1;
    if (bDone) totalPromptsCompleted += 1;
    if (aDone || bDone) monthsCompleted += 1;
  });

  return {
    monthsCompleted,
    totalMonths: 12,
    totalPromptsCompleted,
    totalPrompts: 24
  };
}

export function calculateReadYourBookshelfStats(ledger) {
  const slots = ledger.readYourBookshelf?.slots || {};
  let completedCount = 0;
  let assignedCount = 0;
  const usedBookIds = {};

  READ_YOUR_BOOKSHELF_PROMPTS.forEach((p) => {
    const bId = slots[p.id];
    if (bId && ledger.books[bId]) {
      assignedCount += 1;
      usedBookIds[bId] = (usedBookIds[bId] || 0) + 1;
      if (ledger.books[bId].status === 'completed') {
        completedCount += 1;
      }
    }
  });

  const duplicateBookIds = Object.keys(usedBookIds).filter((id) => usedBookIds[id] > 1);

  return {
    completedCount,
    assignedCount,
    totalPrompts: 12,
    duplicateBookIds
  };
}

export function calculateJourneyThroughTimeStats(ledger) {
  const months = ledger.journeyThroughTime?.months || {};
  let monthsCompleted = 0;
  let totalBooksCompleted = 0;

  JOURNEY_THROUGH_TIME_MONTHS.forEach((m) => {
    const entry = months[m.id] || {};
    const thisDone = entry.thisBookId && ledger.books[entry.thisBookId]?.status === 'completed';
    const thatDone = entry.thatBookId && ledger.books[entry.thatBookId]?.status === 'completed';
    if (thisDone) totalBooksCompleted += 1;
    if (thatDone) totalBooksCompleted += 1;
    if (thisDone || thatDone) monthsCompleted += 1;
  });

  return {
    monthsCompleted,
    totalMonths: 12,
    totalBooksCompleted
  };
}

/**
 * Smart helper for "2027 Read Your Bookshelf" (The Grammar Games):
 * Scans your existing shelf books and highlights titles that naturally fit a prompt!
 */
export function getGrammarMatchingBooks(books, promptId) {
  const all = Object.values(books);
  return all.filter((bk) => {
    const title = (bk.title || '').trim();
    const lower = title.toLowerCase();
    const words = title.split(/\s+/).filter(Boolean);

    switch (promptId) {
      case 'ryb-feb': // Possessive word
        return /\b(your|my|his|her|our|their|its)\b/i.test(title) || /'s\b/.test(title);
      case 'ryb-mar': // ? or !
        return /[?!]/.test(title);
      case 'ryb-may': // Comparative adjective
        return /\b\w+er\b/i.test(title) && !/\b(her|over|under|after|winter|murder|parlor|flower|silver)\b/i.test(lower);
      case 'ryb-jul': // Word describing something small
        return /\b(small|tiny|little|piccolo|petit|mini|minuscule|short)\b/i.test(title);
      case 'ryb-aug': // Full sentence (4+ words with verb/structure)
        return words.length >= 4;
      case 'ryb-sep': {
        // Alliteration (2+ words starting with same letter)
        const initials = words
          .map((w) => w.replace(/[^a-zA-Z]/g, '').toLowerCase()[0])
          .filter(Boolean);
        return new Set(initials).size < initials.length;
      }
      case 'ryb-oct': // Compound noun
        return /(bookstore|moonlight|midwinter|heartstopper|icecream|flower|sunlight|starlight|nightshade|greywood)/i.test(
          title
        );
      case 'ryb-nov': // Tangible item
        return /\b(clock|key|book|sword|crown|parlor|diary|hotel|pie|cup|coffee|ring|letter|map|scarf|cape)\b/i.test(
          title
        );
      default:
        return false;
    }
  });
}

export function buildBookAssignmentsMap(ledger, romanceopolySpaces) {
  const map = {};
  Object.keys(ledger.books).forEach((id) => {
    map[id] = [];
  });

  // 1. Once Upon A Year
  ledger.oyay.volumes.forEach((vol) => {
    vol.chapters.forEach((ch) => {
      ch.coreQuests.forEach((q) => {
        if (q.bookId && map[q.bookId]) {
          map[q.bookId].push({
            realm: 'oyay',
            label: `OYAY Ch.${ch.number}: ${q.prompt}`,
            badge: `🏰 OYAY Ch.${ch.number} (${q.points} pts)`
          });
        }
      });
      ch.companionQuests.forEach((q) => {
        if (q.bookId && map[q.bookId]) {
          map[q.bookId].push({
            realm: 'oyay',
            label: `OYAY Ch.${ch.number}: ${q.prompt}`,
            badge: `🏰 OYAY Ch.${ch.number} (${q.tokens} tokens)`
          });
        }
      });
      (ch.bonusQuests || []).forEach((q) => {
        if (q.bookId && map[q.bookId]) {
          map[q.bookId].push({
            realm: 'oyay',
            label: `OYAY Bonus (${q.label}): ${q.prompt}`,
            badge: `✨ OYAY Ch.${ch.number} Bonus`
          });
        }
      });
    });
  });

  // 2. Romanceopoly 2027
  romanceopolySpaces.forEach((sp) => {
    if (sp.bookId && map[sp.bookId]) {
      map[sp.bookId].push({
        realm: 'romanceopoly',
        label: `Romanceopoly ${sp.code} (${sp.landmark}): ${sp.prompt}`,
        badge: `🎓 Romanceopoly: ${sp.landmark}`
      });
    }
  });

  ledger.romanceopoly.clubs.forEach((club) => {
    club.prompts.forEach((p) => {
      if (p.bookId && map[p.bookId]) {
        map[p.bookId].push({
          realm: 'romanceopoly',
          label: `Club ${club.name}: ${p.text}`,
          badge: `${club.icon} ${club.name}`
        });
      }
    });
  });

  ledger.romanceopoly.events.forEach((evt) => {
    evt.prompts.forEach((p) => {
      if (p.bookId && map[p.bookId]) {
        map[p.bookId].push({
          realm: 'romanceopoly',
          label: `Event ${evt.name}: ${p.text}`,
          badge: `${evt.icon} ${evt.name}`
        });
      }
    });
  });

  ledger.romanceopoly.monthlyStudy.forEach((m) => {
    if (m.bookId && map[m.bookId]) {
      map[m.bookId].push({
        realm: 'romanceopoly',
        label: `2027 Study (${m.month})`,
        badge: `📅 ${m.month} Study`
      });
    }
  });

  // 3. Probably Reading Challenge
  const prSlots = ledger.probablyReading?.slots || {};
  PROBABLY_READING_CHAPTERS.forEach((ch) => {
    ch.prompts.forEach((p) => {
      const bId = prSlots[p.id];
      if (bId && map[bId]) {
        map[bId].push({
          realm: 'probablyReading',
          label: `Probably Reading Ch.${ch.number}: ${p.text}`,
          badge: `⭐ Probably Reading Ch.${ch.number}`
        });
      }
    });
  });

  // 4. A Cosy Whimsathon 2027
  const cwMonths = ledger.cosyWhimsathon?.months || {};
  COSY_WHIMSATHON_MONTHS.forEach((m) => {
    const entry = cwMonths[m.id] || {};
    if (entry.pathABookId && map[entry.pathABookId]) {
      map[entry.pathABookId].push({
        realm: 'cosyWhimsathon',
        label: `Whimsathon ${m.month}: ${m.pathA.prompt}`,
        badge: `🫖 Whimsathon (${m.month} A)`
      });
    }
    if (entry.pathBBookId && map[entry.pathBBookId]) {
      map[entry.pathBBookId].push({
        realm: 'cosyWhimsathon',
        label: `Whimsathon ${m.month}: ${m.pathB.prompt}`,
        badge: `🫖 Whimsathon (${m.month} B)`
      });
    }
  });

  // 5. 2027 Read Your Bookshelf
  const rybSlots = ledger.readYourBookshelf?.slots || {};
  READ_YOUR_BOOKSHELF_PROMPTS.forEach((p) => {
    const bId = rybSlots[p.id];
    if (bId && map[bId]) {
      map[bId].push({
        realm: 'readYourBookshelf',
        label: `Read Your Bookshelf (${p.month}): ${p.rule}`,
        badge: `🔤 Grammar (${p.month})`
      });
    }
  });

  // 6. 2027 Journey Through Time
  const jttMonths = ledger.journeyThroughTime?.months || {};
  JOURNEY_THROUGH_TIME_MONTHS.forEach((m) => {
    const entry = jttMonths[m.id] || {};
    if (entry.thisBookId && map[entry.thisBookId]) {
      map[entry.thisBookId].push({
        realm: 'journeyThroughTime',
        label: `Journey Through Time (${m.month}): ${m.thisOption}`,
        badge: `⏳ Time Travel: ${m.thisOption}`
      });
    }
    if (entry.thatBookId && map[entry.thatBookId]) {
      map[entry.thatBookId].push({
        realm: 'journeyThroughTime',
        label: `Journey Through Time (${m.month}): ${m.thatOption}`,
        badge: `⏳ Time Travel: ${m.thatOption}`
      });
    }
  });

  return map;
}