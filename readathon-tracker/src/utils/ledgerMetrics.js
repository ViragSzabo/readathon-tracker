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

export function buildBookAssignmentsMap(ledger, romanceopolySpaces) {
  const map = {};
  Object.keys(ledger.books).forEach((id) => {
    map[id] = [];
  });

  ledger.oyay.volumes.forEach((vol) => {
    vol.chapters.forEach((ch) => {
      ch.coreQuests.forEach((q) => {
        if (q.bookId && map[q.bookId]) {
          map[q.bookId].push({
            realm: 'oyay',
            label: `OYAY Ch.${ch.number}: ${q.prompt}`,
            badge: `🏰 Ch.${ch.number} Core (${q.points} pts)`
          });
        }
      });
      ch.companionQuests.forEach((q) => {
        if (q.bookId && map[q.bookId]) {
          map[q.bookId].push({
            realm: 'oyay',
            label: `OYAY Ch.${ch.number}: ${q.prompt}`,
            badge: `🏰 Ch.${ch.number} Companion (${q.tokens} tokens)`
          });
        }
      });
      (ch.bonusQuests || []).forEach((q) => {
        if (q.bookId && map[q.bookId]) {
          map[q.bookId].push({
            realm: 'oyay',
            label: `OYAY Bonus (${q.label}): ${q.prompt}`,
            badge: `✨ Ch.${ch.number} Bonus`
          });
        }
      });
    });
  });

  romanceopolySpaces.forEach((sp) => {
    if (sp.bookId && map[sp.bookId]) {
      map[sp.bookId].push({
        realm: 'romanceopoly',
        label: `Romanceopoly ${sp.code} (${sp.landmark}): ${sp.prompt}`,
        badge: `🎓 ${sp.landmark}`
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

  return map;
}