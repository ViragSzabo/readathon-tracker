import { useState, useEffect, useMemo } from 'react';
import { createInitialState } from '../romanceopoly/state/Initial';
import { SPINE_PALETTE } from '../romanceopoly/state/palette';
import { buildRomanceopolyBoard } from '../utils/buildRomanceopolyBoard';
import {
  PROBABLY_READING_CHAPTERS,
  createDefaultPartyState
} from '../data/partyChallengesData';
import { createDefaultCharacters } from '../data/characterDefaults';
import {
  calculateOyayStats,
  calculateRomanceopolyStats,
  calculateProbablyReadingStats,
  calculateCosyWhimsathonStats,
  calculateReadYourBookshelfStats,
  calculateJourneyThroughTimeStats,
  buildBookAssignmentsMap
} from '../utils/ledgerMetrics';

const STORAGE_KEY = 'travelers_reading_ledger_v1';

const getListKey = (section) =>
  section === 'core'
    ? 'coreQuests'
    : section === 'companion'
    ? 'companionQuests'
    : 'bonusQuests';

function migrateOyayVolumeTwo(oyay) {
  const volume = oyay.volumes.find((item) => item.id === 'vol-2');
  const chapter = volume?.chapters.find(
    (item) => item.id === 'vol2-ch1' && item.title === 'Chapter 1: Beyond the Horizon'
  );
  if (!chapter) return oyay;

  const updatedVolume = createInitialState().oyay.volumes.find((item) => item.id === 'vol-2');
  const updatedChapter = updatedVolume.chapters.find((item) => item.id === 'vol2-ch1');
  const customQuests = (key) => (chapter[key] || []).filter((quest) => quest.id.startsWith('custom-'));

  return {
    ...oyay,
    volumes: oyay.volumes.map((item) =>
      item.id !== 'vol-2'
        ? item
        : {
            ...item,
            title: updatedVolume.title,
            subtitle: updatedVolume.subtitle,
            prologueTitle: updatedVolume.prologueTitle,
            prologue: updatedVolume.prologue,
            chapters: item.chapters.map((itemChapter) =>
              itemChapter.id !== 'vol2-ch1'
                ? itemChapter
                : {
                    ...updatedChapter,
                    coreQuests: [...updatedChapter.coreQuests, ...customQuests('coreQuests')],
                    companionQuests: [
                      ...updatedChapter.companionQuests,
                      ...customQuests('companionQuests')
                    ],
                    bonusQuests: [
                      ...updatedChapter.bonusQuests,
                      ...customQuests('bonusQuests')
                    ]
                  }
            )
          }
    )
  };
}

function hydrateLedgerState(parsed) {
  const defaults = createDefaultPartyState();
  const defaultChars = createDefaultCharacters(parsed.oyay?.travelerName);
  const defaultRomanceopoly = createInitialState().romanceopoly;

  const departmentMigration = {
    'Fantasy Theory': 'Ruinous Arts',
    'Romantic Arts': 'Current Affairs',
    'Historical Studies': 'Unnatural Sciences',
    'Dark Psychology': 'Applied Mythology',
    'Paranormal Studies': 'Applied Mythology'
  };

  const savedRomanceopoly = parsed.romanceopoly || {};
  const validDepartments = [
    'Applied Mythology',
    'Ruinous Arts',
    'Unnatural Sciences',
    'Current Affairs',
    'Special Collections'
  ];
  const migrateDepartment = (name, fallback) =>
    departmentMigration[name] || (validDepartments.includes(name) ? name : fallback);

  const migrateNamedGroups = (savedGroups, defaultGroups) =>
    defaultGroups.map((defaultGroup, groupIdx) => {
      const savedGroup = (savedGroups || []).find((item) => item.id === defaultGroup.id)
        || (savedGroups || [])[groupIdx];
      return {
        ...defaultGroup,
        prompts: defaultGroup.prompts.map((defaultPrompt, promptIdx) => ({
          ...defaultPrompt,
          bookId: savedGroup?.prompts?.[promptIdx]?.bookId || null
        }))
      };
    });

  const romanceopoly = {
    ...defaultRomanceopoly,
    ...savedRomanceopoly,
    major: migrateDepartment(
      savedRomanceopoly.major,
      defaultRomanceopoly.major
    ),
    minor: migrateDepartment(
      savedRomanceopoly.minor,
      defaultRomanceopoly.minor
    ),
    clubs: migrateNamedGroups(savedRomanceopoly.clubs, defaultRomanceopoly.clubs),
    events: migrateNamedGroups(savedRomanceopoly.events, defaultRomanceopoly.events),
    monthlyStudy: defaultRomanceopoly.monthlyStudy.map((defaultMonth, idx) => ({
      ...defaultMonth,
      bookId: savedRomanceopoly.monthlyStudy?.[idx]?.bookId || null
    })),
    spaceData: savedRomanceopoly.spaceData || {}
  };

  const mergedCharacters = {};
  Object.keys(defaultChars).forEach((key) => {
    mergedCharacters[key] = {
      ...defaultChars[key],
      ...(parsed.characters?.[key] || {})
    };
  });

  return {
    ...parsed,
    romanceopoly,
    oyay: migrateOyayVolumeTwo(parsed.oyay),
    characters: mergedCharacters,
    probablyReading: {
      slots: {
        ...defaults.probablyReading.slots,
        ...(parsed.probablyReading?.slots || {})
      }
    },
    cosyWhimsathon: {
      months: {
        ...defaults.cosyWhimsathon.months,
        ...(parsed.cosyWhimsathon?.months || {})
      }
    },
    readYourBookshelf: {
      slots: {
        ...defaults.readYourBookshelf.slots,
        ...(parsed.readYourBookshelf?.slots || {})
      }
    },
    journeyThroughTime: {
      months: {
        ...defaults.journeyThroughTime.months,
        ...(parsed.journeyThroughTime?.months || {})
      }
    }
  };
}

function buildFreshCompleteState() {
  return hydrateLedgerState(createInitialState());
}

function applyRomanceopolyAssignment(romanceopoly, target, bookId) {
  const { type, spaceIndex, groupId, promptId } = target;

  if (type === 'board' && typeof spaceIndex === 'number') {
    return {
      ...romanceopoly,
      spaceData: {
        ...romanceopoly.spaceData,
        [spaceIndex]: {
          ...(romanceopoly.spaceData[spaceIndex] || {}),
          bookId
        }
      }
    };
  }

  if (type === 'club') {
    return {
      ...romanceopoly,
      clubs: romanceopoly.clubs.map((c) =>
        c.id === groupId
          ? {
              ...c,
              prompts: c.prompts.map((p) => (p.id === promptId ? { ...p, bookId } : p))
            }
          : c
      )
    };
  }

  if (type === 'event') {
    return {
      ...romanceopoly,
      events: romanceopoly.events.map((e) =>
        e.id === groupId
          ? {
              ...e,
              prompts: e.prompts.map((p) => (p.id === promptId ? { ...p, bookId } : p))
            }
          : e
      )
    };
  }

  if (type === 'monthly') {
    return {
      ...romanceopoly,
      monthlyStudy: romanceopoly.monthlyStudy.map((m) =>
        m.id === promptId ? { ...m, bookId } : m
      )
    };
  }

  return romanceopoly;
}

export function useLedgerActions({ showToast, triggerCelebration }) {
  const [ledger, setLedger] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.books && parsed.oyay && parsed.romanceopoly) {
          return hydrateLedgerState(parsed);
        }
      }
    } catch (err) {
      console.warn('Could not load saved ledger, starting fresh:', err);
    }
    return buildFreshCompleteState();
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(ledger));
    } catch (err) {
      console.warn('Failed to persist ledger:', err);
    }
  }, [ledger]);

  const oyayStats = useMemo(() => calculateOyayStats(ledger), [ledger]);
  const romanceopolySpaces = useMemo(
    () => buildRomanceopolyBoard(ledger.romanceopoly),
    [ledger.romanceopoly]
  );
  const romanceopolyStats = useMemo(
    () => calculateRomanceopolyStats(romanceopolySpaces, ledger),
    [romanceopolySpaces, ledger]
  );
  const probablyReadingStats = useMemo(
    () => calculateProbablyReadingStats(ledger),
    [ledger]
  );
  const cosyWhimsathonStats = useMemo(
    () => calculateCosyWhimsathonStats(ledger),
    [ledger]
  );
  const readYourBookshelfStats = useMemo(
    () => calculateReadYourBookshelfStats(ledger),
    [ledger]
  );
  const journeyThroughTimeStats = useMemo(
    () => calculateJourneyThroughTimeStats(ledger),
    [ledger]
  );
  const bookAssignmentsMap = useMemo(
    () => buildBookAssignmentsMap(ledger, romanceopolySpaces),
    [ledger, romanceopolySpaces]
  );

  // ==========================================================================
  // CHARACTER SHEET UPDATES
  // ==========================================================================

  const updateCharacterProfile = (realmKey, patch) => {
    setLedger((prev) => ({
      ...prev,
      oyay:
        realmKey === 'oyay' && patch.name
          ? { ...prev.oyay, travelerName: patch.name }
          : prev.oyay,
      characters: {
        ...prev.characters,
        [realmKey]: {
          ...prev.characters[realmKey],
          ...patch
        }
      }
    }));
    showToast('Updated Character Sheet!', 'emerald');
  };

  // ==========================================================================
  // BOOK & QUEST HANDLERS
  // ==========================================================================

  const toggleBookStatus = (bookId) => {
    const book = ledger.books[bookId];
    if (!book) return;
    const order = ['completed', 'reading', 'planned'];
    const nextStatus = order[(order.indexOf(book.status) + 1) % order.length];

    setLedger((prev) => ({
      ...prev,
      books: {
        ...prev.books,
        [bookId]: { ...book, status: nextStatus }
      }
    }));

    if (nextStatus === 'completed') {
      triggerCelebration();
      showToast(`Marked "${book.title}" as Completed!`, 'emerald');
    } else {
      showToast(
        `Updated "${book.title}" to ${nextStatus === 'reading' ? 'Currently Reading' : 'Planned TBR'}.`,
        'gold'
      );
    }
  };

  const updateBookShelfOutcome = (bookId, shelfOutcome) => {
    const book = ledger.books[bookId];
    if (!book) return;
    setLedger((prev) => ({
      ...prev,
      books: {
        ...prev.books,
        [bookId]: { ...book, shelfOutcome }
      }
    }));
  };

  const setOyayQuestBook = (volumeId, chapterId, section, questId, bookId) => {
    const listKey = getListKey(section);
    setLedger((prev) => ({
      ...prev,
      oyay: {
        ...prev.oyay,
        volumes: prev.oyay.volumes.map((vol) =>
          vol.id !== volumeId
            ? vol
            : {
                ...vol,
                chapters: vol.chapters.map((ch) =>
                  ch.id !== chapterId
                    ? ch
                    : {
                        ...ch,
                        [listKey]: (ch[listKey] || []).map((q) =>
                          q.id === questId ? { ...q, bookId } : q
                        )
                      }
                )
              }
        )
      }
    }));

    if (bookId && ledger.books[bookId]?.status === 'completed') {
      triggerCelebration();
    }
  };

  const moveOrSwapOyayBooks = (source, target) => {
    if (
      source.volumeId === target.volumeId &&
      source.chapterId === target.chapterId &&
      source.section === target.section &&
      source.questId === target.questId
    ) {
      return;
    }

    let sourceBookId = null;
    let targetBookId = null;

    ledger.oyay.volumes.forEach((vol) => {
      vol.chapters.forEach((ch) => {
        if (vol.id === source.volumeId && ch.id === source.chapterId) {
          const found = (ch[getListKey(source.section)] || []).find((q) => q.id === source.questId);
          if (found) sourceBookId = found.bookId;
        }
        if (vol.id === target.volumeId && ch.id === target.chapterId) {
          const found = (ch[getListKey(target.section)] || []).find((q) => q.id === target.questId);
          if (found) targetBookId = found.bookId;
        }
      });
    });

    if (!sourceBookId) return;

    setLedger((prev) => ({
      ...prev,
      oyay: {
        ...prev.oyay,
        volumes: prev.oyay.volumes.map((vol) => ({
          ...vol,
          chapters: vol.chapters.map((ch) => {
            const updateList = (list, sec) =>
              (list || []).map((q) => {
                if (
                  vol.id === source.volumeId &&
                  ch.id === source.chapterId &&
                  sec === source.section &&
                  q.id === source.questId
                ) {
                  return { ...q, bookId: targetBookId || null };
                }
                if (
                  vol.id === target.volumeId &&
                  ch.id === target.chapterId &&
                  sec === target.section &&
                  q.id === target.questId
                ) {
                  return { ...q, bookId: sourceBookId };
                }
                return q;
              });

            return {
              ...ch,
              coreQuests: updateList(ch.coreQuests, 'core'),
              companionQuests: updateList(ch.companionQuests, 'companion'),
              bonusQuests: updateList(ch.bonusQuests, 'bonus')
            };
          })
        }))
      }
    }));

    const sourceTitle = ledger.books[sourceBookId]?.title || 'Book';
    if (targetBookId) {
      const targetTitle = ledger.books[targetBookId]?.title || 'Book';
      showToast(`Swapped "${sourceTitle}" ↔ "${targetTitle}"`, 'emerald');
    } else {
      showToast(`Moved "${sourceTitle}" to new quest slot!`, 'emerald');
    }
    triggerCelebration();
  };

  const updateOyayQuestMeta = (volumeId, chapterId, section, questId, patch) => {
    const listKey = getListKey(section);
    setLedger((prev) => ({
      ...prev,
      oyay: {
        ...prev.oyay,
        volumes: prev.oyay.volumes.map((vol) =>
          vol.id !== volumeId
            ? vol
            : {
                ...vol,
                chapters: vol.chapters.map((ch) =>
                  ch.id !== chapterId
                    ? ch
                    : {
                        ...ch,
                        [listKey]: (ch[listKey] || []).map((q) =>
                          q.id === questId ? { ...q, ...patch } : q
                        )
                      }
                )
              }
        )
      }
    }));
  };

  const assignRomanceopolySlot = (target, bookId) => {
    setLedger((prev) => ({
      ...prev,
      romanceopoly: applyRomanceopolyAssignment(prev.romanceopoly, target, bookId)
    }));
    if (bookId && ledger.books[bookId]?.status === 'completed') triggerCelebration();
    if (bookId) {
      showToast(`Assigned "${ledger.books[bookId]?.title}" to Romanceopoly 2027!`, 'emerald');
    }
  };

  const assignProbablyReadingSlot = (chapterId, promptId, bookId) => {
    if (bookId) {
      const chapter = PROBABLY_READING_CHAPTERS.find((c) => c.id === chapterId);
      const slots = ledger.probablyReading?.slots || {};
      const alreadyInChapter = chapter?.prompts.some(
        (p) => p.id !== promptId && slots[p.id] === bookId
      );
      if (alreadyInChapter) {
        showToast(
          `Rule check: "${ledger.books[bookId]?.title}" is already used in ${chapter.title}! Pick a different chapter.`,
          'rose'
        );
        return false;
      }

      const alreadyUsedCount = Object.entries(slots).filter(
        ([pId, bId]) => pId !== promptId && bId === bookId
      ).length;

      if (alreadyUsedCount === 1 && probablyReadingStats.passesRemaining <= 0) {
        showToast(
          'No Book Passes remaining! Complete 5 prompts to earn another Pass.',
          'rose'
        );
        return false;
      }

      if (alreadyUsedCount === 1) {
        showToast(
          `Used 1 Book Pass to double-count "${ledger.books[bookId]?.title}" across chapters!`,
          'gold'
        );
      } else {
        showToast(`Assigned "${ledger.books[bookId]?.title}" to Probably Reading!`, 'emerald');
      }
    }

    setLedger((prev) => ({
      ...prev,
      probablyReading: {
        ...prev.probablyReading,
        slots: {
          ...(prev.probablyReading?.slots || {}),
          [promptId]: bookId
        }
      }
    }));

    if (bookId && ledger.books[bookId]?.status === 'completed') {
      triggerCelebration();
    }
    return true;
  };

  const assignCosyWhimsathonSlot = (monthId, pathKey, bookId) => {
    setLedger((prev) => ({
      ...prev,
      cosyWhimsathon: {
        ...prev.cosyWhimsathon,
        months: {
          ...(prev.cosyWhimsathon?.months || {}),
          [monthId]: {
            ...(prev.cosyWhimsathon?.months?.[monthId] || {}),
            [pathKey]: bookId
          }
        }
      }
    }));

    if (bookId) {
      if (ledger.books[bookId]?.status === 'completed') triggerCelebration();
      showToast(`Assigned "${ledger.books[bookId]?.title}" to A Cosy Whimsathon!`, 'emerald');
    }
  };

  const assignReadYourBookshelfSlot = (promptId, bookId) => {
    if (bookId) {
      const slots = ledger.readYourBookshelf?.slots || {};
      const alreadyUsed = Object.entries(slots).some(
        ([pId, bId]) => pId !== promptId && bId === bookId
      );
      if (alreadyUsed) {
        showToast(
          `Note: Chantel's rules ask for 12 distinct books in Read Your Bookshelf (cross-challenge double-dips are still welcome!).`,
          'gold'
        );
      } else {
        showToast(`Assigned "${ledger.books[bookId]?.title}" to Read Your Bookshelf!`, 'emerald');
      }
    }

    setLedger((prev) => ({
      ...prev,
      readYourBookshelf: {
        ...prev.readYourBookshelf,
        slots: {
          ...(prev.readYourBookshelf?.slots || {}),
          [promptId]: bookId
        }
      }
    }));

    if (bookId && ledger.books[bookId]?.status === 'completed') {
      triggerCelebration();
    }
  };

  const assignJourneyThroughTimeSlot = (monthId, side, bookId) => {
    const field = side === 'this' ? 'thisBookId' : 'thatBookId';
    setLedger((prev) => ({
      ...prev,
      journeyThroughTime: {
        ...prev.journeyThroughTime,
        months: {
          ...(prev.journeyThroughTime?.months || {}),
          [monthId]: {
            ...(prev.journeyThroughTime?.months?.[monthId] || { selectedSide: side }),
            selectedSide: side,
            [field]: bookId
          }
        }
      }
    }));

    if (bookId) {
      if (ledger.books[bookId]?.status === 'completed') triggerCelebration();
      showToast(`Assigned "${ledger.books[bookId]?.title}" to Journey Through Time!`, 'emerald');
    }
  };

  const setJourneyTimeChoice = (monthId, side) => {
    setLedger((prev) => ({
      ...prev,
      journeyThroughTime: {
        ...prev.journeyThroughTime,
        months: {
          ...(prev.journeyThroughTime?.months || {}),
          [monthId]: {
            ...(prev.journeyThroughTime?.months?.[monthId] || {}),
            selectedSide: side
          }
        }
      }
    }));
  };

  const assignPartySlotFromModal = (source, bookId) => {
    if (source.challenge === 'probablyReading') {
      assignProbablyReadingSlot(source.chapterId, source.promptId, bookId);
    } else if (source.challenge === 'cosyWhimsathon') {
      assignCosyWhimsathonSlot(source.monthId, source.pathKey, bookId);
    } else if (source.challenge === 'readYourBookshelf') {
      assignReadYourBookshelfSlot(source.promptId, bookId);
    } else if (source.challenge === 'journeyThroughTime') {
      assignJourneyThroughTimeSlot(source.monthId, source.side, bookId);
    }
  };

  // ==========================================================================
  // UNIFIED "MATCH THIS BOOK EVERYWHERE" TOGGLE
  // ==========================================================================

  const toggleBookPromptAssignment = (bookId, target) => {
    if (!bookId || !target) return;

    if (target.challenge === 'oyay') {
      const { volumeId, chapterId, section, questId, currentBookId } = target;
      const nextBookId = currentBookId === bookId ? null : bookId;
      setOyayQuestBook(volumeId, chapterId, section, questId, nextBookId);
      showToast(
        nextBookId
          ? `Matched "${ledger.books[bookId]?.title}" to OYAY!`
          : 'Unmatched from OYAY quest.',
        nextBookId ? 'emerald' : 'gold'
      );
      return;
    }

    if (target.challenge === 'romanceopoly') {
      const nextBookId = target.currentBookId === bookId ? null : bookId;
      assignRomanceopolySlot(target, nextBookId);
      if (!nextBookId) showToast('Unmatched from Romanceopoly 2027.', 'gold');
      return;
    }

    if (target.challenge === 'probablyReading') {
      const nextBookId = target.currentBookId === bookId ? null : bookId;
      assignProbablyReadingSlot(target.chapterId, target.promptId, nextBookId);
      if (!nextBookId) showToast('Unmatched from Probably Reading.', 'gold');
      return;
    }

    if (target.challenge === 'cosyWhimsathon') {
      const nextBookId = target.currentBookId === bookId ? null : bookId;
      assignCosyWhimsathonSlot(target.monthId, target.pathKey, nextBookId);
      if (!nextBookId) showToast('Unmatched from A Cosy Whimsathon.', 'gold');
      return;
    }

    if (target.challenge === 'readYourBookshelf') {
      const nextBookId = target.currentBookId === bookId ? null : bookId;
      assignReadYourBookshelfSlot(target.promptId, nextBookId);
      if (!nextBookId) showToast('Unmatched from Read Your Bookshelf.', 'gold');
      return;
    }

    if (target.challenge === 'journeyThroughTime') {
      const nextBookId = target.currentBookId === bookId ? null : bookId;
      assignJourneyThroughTimeSlot(target.monthId, target.side, nextBookId);
      if (!nextBookId) showToast('Unmatched from Journey Through Time.', 'gold');
    }
  };

  // ==========================================================================
  // SAVE / DELETE / BACKUP BOOK HANDLERS
  // ==========================================================================

  const handleSaveBook = (bookPayload, targetLinks) => {
    const id = bookPayload.id || `bk-${Date.now()}`;
    const savedBook = {
      ...bookPayload,
      id,
      shelfOutcome: bookPayload.shelfOutcome || 'undecided',
      color:
        bookPayload.color ||
        SPINE_PALETTE[Object.keys(ledger.books).length % SPINE_PALETTE.length]
    };

    setLedger((prev) => {
      let nextState = {
        ...prev,
        books: { ...prev.books, [id]: savedBook }
      };

      if (targetLinks?.oyay) {
        const { volumeId, chapterId, section, questId } = targetLinks.oyay;
        const listKey = getListKey(section);
        nextState = {
          ...nextState,
          oyay: {
            ...nextState.oyay,
            volumes: nextState.oyay.volumes.map((vol) =>
              vol.id !== volumeId
                ? vol
                : {
                    ...vol,
                    chapters: vol.chapters.map((ch) =>
                      ch.id !== chapterId
                        ? ch
                        : {
                            ...ch,
                            [listKey]: (ch[listKey] || []).map((q) =>
                              q.id === questId ? { ...q, bookId: id } : q
                            )
                          }
                    )
                  }
            )
          }
        };
      }

      if (targetLinks?.romanceopoly) {
        nextState = {
          ...nextState,
          romanceopoly: applyRomanceopolyAssignment(
            nextState.romanceopoly,
            targetLinks.romanceopoly,
            id
          )
        };
      }

      if (targetLinks?.party) {
        const p = targetLinks.party;
        if (p.challenge === 'probablyReading') {
          nextState = {
            ...nextState,
            probablyReading: {
              ...nextState.probablyReading,
              slots: {
                ...(nextState.probablyReading?.slots || {}),
                [p.promptId]: id
              }
            }
          };
        } else if (p.challenge === 'cosyWhimsathon') {
          nextState = {
            ...nextState,
            cosyWhimsathon: {
              ...nextState.cosyWhimsathon,
              months: {
                ...(nextState.cosyWhimsathon?.months || {}),
                [p.monthId]: {
                  ...(nextState.cosyWhimsathon?.months?.[p.monthId] || {}),
                  [p.pathKey]: id
                }
              }
            }
          };
        } else if (p.challenge === 'readYourBookshelf') {
          nextState = {
            ...nextState,
            readYourBookshelf: {
              ...nextState.readYourBookshelf,
              slots: {
                ...(nextState.readYourBookshelf?.slots || {}),
                [p.promptId]: id
              }
            }
          };
        } else if (p.challenge === 'journeyThroughTime') {
          const field = p.side === 'this' ? 'thisBookId' : 'thatBookId';
          nextState = {
            ...nextState,
            journeyThroughTime: {
              ...nextState.journeyThroughTime,
              months: {
                ...(nextState.journeyThroughTime?.months || {}),
                [p.monthId]: {
                  ...(nextState.journeyThroughTime?.months?.[p.monthId] || {}),
                  selectedSide: p.side,
                  [field]: id
                }
              }
            }
          };
        }
      }

      return nextState;
    });

    if (savedBook.status === 'completed') triggerCelebration();
    showToast(`Saved "${savedBook.title}" to your Ledger!`, 'emerald');
  };

  const handleDeleteBook = (bookId) => {
    const title = ledger.books[bookId]?.title || 'Book';
    setLedger((prev) => {
      const nextBooks = { ...prev.books };
      delete nextBooks[bookId];

      const nextSpaceData = {};
      Object.entries(prev.romanceopoly.spaceData).forEach(([k, v]) => {
        nextSpaceData[k] = v.bookId === bookId ? { ...v, bookId: null } : v;
      });

      const nextPrSlots = {};
      Object.entries(prev.probablyReading?.slots || {}).forEach(([k, v]) => {
        nextPrSlots[k] = v === bookId ? null : v;
      });

      const nextCwMonths = {};
      Object.entries(prev.cosyWhimsathon?.months || {}).forEach(([k, v]) => {
        nextCwMonths[k] = {
          pathABookId: v.pathABookId === bookId ? null : v.pathABookId,
          pathBBookId: v.pathBBookId === bookId ? null : v.pathBBookId
        };
      });

      const nextRybSlots = {};
      Object.entries(prev.readYourBookshelf?.slots || {}).forEach(([k, v]) => {
        nextRybSlots[k] = v === bookId ? null : v;
      });

      const nextJttMonths = {};
      Object.entries(prev.journeyThroughTime?.months || {}).forEach(([k, v]) => {
        nextJttMonths[k] = {
          ...v,
          thisBookId: v.thisBookId === bookId ? null : v.thisBookId,
          thatBookId: v.thatBookId === bookId ? null : v.thatBookId
        };
      });

      return {
        ...prev,
        books: nextBooks,
        oyay: {
          ...prev.oyay,
          volumes: prev.oyay.volumes.map((vol) => ({
            ...vol,
            chapters: vol.chapters.map((ch) => ({
              ...ch,
              coreQuests: ch.coreQuests.map((q) => (q.bookId === bookId ? { ...q, bookId: null } : q)),
              companionQuests: ch.companionQuests.map((q) =>
                q.bookId === bookId ? { ...q, bookId: null } : q
              ),
              bonusQuests: (ch.bonusQuests || []).map((q) =>
                q.bookId === bookId ? { ...q, bookId: null } : q
              )
            }))
          }))
        },
        romanceopoly: {
          ...prev.romanceopoly,
          spaceData: nextSpaceData,
          clubs: prev.romanceopoly.clubs.map((c) => ({
            ...c,
            prompts: c.prompts.map((p) => (p.bookId === bookId ? { ...p, bookId: null } : p))
          })),
          events: prev.romanceopoly.events.map((e) => ({
            ...e,
            prompts: e.prompts.map((p) => (p.bookId === bookId ? { ...p, bookId: null } : p))
          })),
          monthlyStudy: prev.romanceopoly.monthlyStudy.map((m) =>
            m.bookId === bookId ? { ...m, bookId: null } : m
          )
        },
        probablyReading: { slots: nextPrSlots },
        cosyWhimsathon: { months: nextCwMonths },
        readYourBookshelf: { slots: nextRybSlots },
        journeyThroughTime: { months: nextJttMonths }
      };
    });
    showToast(`Removed "${title}" from the Ledger.`, 'gold');
  };

  const addCustomQuest = (volumeId, chapterId, { prompt, rewardType, rewardAmount }) => {
    const newQuest = {
      id: `custom-${Date.now()}`,
      prompt,
      ...(rewardType === 'points'
        ? { points: Number(rewardAmount) || 5 }
        : { tokens: Number(rewardAmount) || 3 }),
      bookId: null
    };
    const listKey = rewardType === 'points' ? 'coreQuests' : 'companionQuests';

    setLedger((prev) => ({
      ...prev,
      oyay: {
        ...prev.oyay,
        volumes: prev.oyay.volumes.map((v) =>
          v.id !== volumeId
            ? v
            : {
                ...v,
                chapters: v.chapters.map((c) =>
                  c.id !== chapterId ? c : { ...c, [listKey]: [...c[listKey], newQuest] }
                )
              }
        )
      }
    }));
    showToast('Added custom quest to chapter!', 'emerald');
  };

  const addVolume2Chapter = ({ title, season, icon }) => {
    setLedger((prev) => ({
      ...prev,
      oyay: {
        ...prev.oyay,
        volumes: prev.oyay.volumes.map((v) => {
          if (v.id !== 'vol-2') return v;
          const nextNum = v.chapters.length + 1;
          return {
            ...v,
            chapters: [
              ...v.chapters,
              {
                id: `vol2-ch${nextNum}-${Date.now()}`,
                number: nextNum,
                title: title || `Chapter ${nextNum}: Uncharted Realm`,
                season: season || 'Volume 2',
                icon: icon || '✨',
                accent: '#1E3A2F',
                coreQuests: [
                  {
                    id: `v2-c${nextNum}-q1-${Date.now()}`,
                    prompt: 'A book that sweeps you into a new adventure.',
                    points: 5,
                    bookId: null
                  }
                ],
                companionQuests: [
                  {
                    id: `v2-c${nextNum}-comp1-${Date.now()}`,
                    prompt: 'A companion read shared with the guild.',
                    tokens: 3,
                    bookId: null
                  }
                ],
                bonusTitle: 'Side Chronicles',
                bonusQuests: []
              }
            ]
          };
        })
      }
    }));
    showToast('Created new Chapter in Volume 2!', 'emerald');
  };

  const handleExportJson = () => {
    const dataStr = JSON.stringify(ledger, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `travelers-reading-ledger-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Exported your Reading Ledger backup (.json)!', 'emerald');
  };

  const handleImportJson = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        if (parsed && parsed.books && parsed.oyay && parsed.romanceopoly) {
          setLedger(hydrateLedgerState(parsed));
          triggerCelebration();
          showToast('Successfully imported your Reading Ledger!', 'emerald');
        } else {
          showToast('Invalid ledger JSON file format.', 'rose');
        }
      } catch {
        showToast('Could not parse the selected JSON file.', 'rose');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleConfirmReset = () => {
    const fresh = buildFreshCompleteState();
    setLedger(fresh);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    showToast('Reset Ledger to your pre-populated Volume 1 state.', 'gold');
  };

  return {
    ledger,
    setLedger,
    oyayStats,
    romanceopolySpaces,
    romanceopolyStats,
    probablyReadingStats,
    cosyWhimsathonStats,
    readYourBookshelfStats,
    journeyThroughTimeStats,
    bookAssignmentsMap,
    updateCharacterProfile,
    toggleBookStatus,
    updateBookShelfOutcome,
    setOyayQuestBook,
    moveOrSwapOyayBooks,
    updateOyayQuestMeta,
    assignRomanceopolySlot,
    assignProbablyReadingSlot,
    assignCosyWhimsathonSlot,
    assignReadYourBookshelfSlot,
    assignJourneyThroughTimeSlot,
    setJourneyTimeChoice,
    assignPartySlotFromModal,
    toggleBookPromptAssignment,
    handleSaveBook,
    handleDeleteBook,
    addCustomQuest,
    addVolume2Chapter,
    handleExportJson,
    handleImportJson,
    handleConfirmReset
  };
}