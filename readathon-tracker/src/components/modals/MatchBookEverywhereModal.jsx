import { useState, useMemo } from 'react';
import {
  BookOpen,
  Check,
  Search,
  Sparkles,
  X
} from 'lucide-react';
import {
  PROBABLY_READING_CHAPTERS,
  COSY_WHIMSATHON_MONTHS,
  READ_YOUR_BOOKSHELF_PROMPTS,
  JOURNEY_THROUGH_TIME_MONTHS
} from '../../data/partyChallengesData';
import { getGrammarMatchingBooks } from '../../utils/ledgerMetrics';

const CHALLENGE_FILTERS = [
  { id: 'all', label: 'All 6 Challenges' },
  { id: 'oyay', label: '🏰 Once Upon A Year' },
  { id: 'romanceopoly', label: '🎓 Romanceopoly 2027' },
  { id: 'probablyReading', label: '⭐ Probably Reading' },
  { id: 'cosyWhimsathon', label: '🫖 Whimsathon' },
  { id: 'readYourBookshelf', label: '🔤 Grammar Games' },
  { id: 'journeyThroughTime', label: '⏳ Journey Through Time' }
];

export default function MatchBookEverywhereModal({
  initialBookId,
  ledger,
  romanceopolySpaces,
  onTogglePrompt,
  onClose
}) {
  const allBooks = Object.values(ledger.books);
  const [selectedBookId, setSelectedBookId] = useState(
    initialBookId || allBooks[0]?.id || ''
  );
  const [challengeTab, setChallengeTab] = useState('all');
  const [promptFilter, setPromptFilter] = useState('');
  const [showOnlyUnfilled, setShowOnlyUnfilled] = useState(false);

  const selectedBook = selectedBookId ? ledger.books[selectedBookId] : null;

  // Build flat searchable list of all prompts across all 6 challenges
  const allPromptRows = useMemo(() => {
    const rows = [];

    // 1. OYAY
    ledger.oyay.volumes.forEach((vol) => {
      vol.chapters.forEach((ch) => {
        ch.coreQuests.forEach((q) => {
          rows.push({
            uid: `oyay-${q.id}`,
            challenge: 'oyay',
            challengeLabel: 'Once Upon A Year',
            group: `${vol.title.split(':')[0]} • Ch.${ch.number} Core (${q.points} pts)`,
            text: q.prompt,
            currentBookId: q.bookId || null,
            descriptor: {
              challenge: 'oyay',
              volumeId: vol.id,
              chapterId: ch.id,
              section: 'core',
              questId: q.id,
              currentBookId: q.bookId || null
            }
          });
        });
        ch.companionQuests.forEach((q) => {
          rows.push({
            uid: `oyay-${q.id}`,
            challenge: 'oyay',
            challengeLabel: 'Once Upon A Year',
            group: `${vol.title.split(':')[0]} • Ch.${ch.number} Companion (${q.tokens} tokens)`,
            text: q.prompt,
            currentBookId: q.bookId || null,
            descriptor: {
              challenge: 'oyay',
              volumeId: vol.id,
              chapterId: ch.id,
              section: 'companion',
              questId: q.id,
              currentBookId: q.bookId || null
            }
          });
        });
      });
    });

    // 2. Romanceopoly 2027 (Board + Clubs + Events + Monthly)
    romanceopolySpaces.forEach((sp) => {
      rows.push({
        uid: `rom-board-${sp.index}`,
        challenge: 'romanceopoly',
        challengeLabel: 'Romanceopoly 2027',
        group: `${sp.code} • ${sp.landmark}`,
        text: sp.prompt,
        currentBookId: sp.bookId || null,
        descriptor: {
          challenge: 'romanceopoly',
          type: 'board',
          spaceIndex: sp.index,
          currentBookId: sp.bookId || null
        }
      });
    });

    ledger.romanceopoly.clubs.forEach((club) => {
      club.prompts.forEach((p) => {
        rows.push({
          uid: `rom-club-${p.id}`,
          challenge: 'romanceopoly',
          challengeLabel: 'Romanceopoly 2027',
          group: `${club.icon} Club: ${club.name}`,
          text: p.text,
          currentBookId: p.bookId || null,
          descriptor: {
            challenge: 'romanceopoly',
            type: 'club',
            groupId: club.id,
            promptId: p.id,
            currentBookId: p.bookId || null
          }
        });
      });
    });

    ledger.romanceopoly.events.forEach((evt) => {
      evt.prompts.forEach((p) => {
        rows.push({
          uid: `rom-evt-${p.id}`,
          challenge: 'romanceopoly',
          challengeLabel: 'Romanceopoly 2027',
          group: `${evt.icon} Event: ${evt.name}`,
          text: p.text,
          currentBookId: p.bookId || null,
          descriptor: {
            challenge: 'romanceopoly',
            type: 'event',
            groupId: evt.id,
            promptId: p.id,
            currentBookId: p.bookId || null
          }
        });
      });
    });

    // 3. Probably Reading Challenge
    const prSlots = ledger.probablyReading?.slots || {};
    PROBABLY_READING_CHAPTERS.forEach((ch) => {
      ch.prompts.forEach((p) => {
        rows.push({
          uid: `pr-${p.id}`,
          challenge: 'probablyReading',
          challengeLabel: 'Probably Reading',
          group: `⭐ ${ch.title}`,
          text: p.text,
          currentBookId: prSlots[p.id] || null,
          descriptor: {
            challenge: 'probablyReading',
            chapterId: ch.id,
            promptId: p.id,
            currentBookId: prSlots[p.id] || null
          }
        });
      });
    });

    // 4. A Cosy Whimsathon 2027
    const cwMonths = ledger.cosyWhimsathon?.months || {};
    COSY_WHIMSATHON_MONTHS.forEach((m) => {
      const entry = cwMonths[m.id] || {};
      rows.push({
        uid: `cw-${m.id}-a`,
        challenge: 'cosyWhimsathon',
        challengeLabel: 'A Cosy Whimsathon',
        group: `🫖 ${m.month} • Choice A`,
        text: m.pathA.prompt,
        currentBookId: entry.pathABookId || null,
        descriptor: {
          challenge: 'cosyWhimsathon',
          monthId: m.id,
          pathKey: 'pathABookId',
          currentBookId: entry.pathABookId || null
        }
      });
      rows.push({
        uid: `cw-${m.id}-b`,
        challenge: 'cosyWhimsathon',
        challengeLabel: 'A Cosy Whimsathon',
        group: `🫖 ${m.month} • Choice B`,
        text: m.pathB.prompt,
        currentBookId: entry.pathBBookId || null,
        descriptor: {
          challenge: 'cosyWhimsathon',
          monthId: m.id,
          pathKey: 'pathBBookId',
          currentBookId: entry.pathBBookId || null
        }
      });
    });

    // 5. 2027 Read Your Bookshelf (with Smart Grammar Match!)
    const rybSlots = ledger.readYourBookshelf?.slots || {};
    READ_YOUR_BOOKSHELF_PROMPTS.forEach((p) => {
      const smartMatches = selectedBookId
        ? getGrammarMatchingBooks({ [selectedBookId]: ledger.books[selectedBookId] }, p.id)
        : [];
      rows.push({
        uid: `ryb-${p.id}`,
        challenge: 'readYourBookshelf',
        challengeLabel: 'Read Your Bookshelf',
        group: `🔤 ${p.month} Grammar`,
        text: p.rule,
        isSmartMatch: smartMatches.length > 0,
        currentBookId: rybSlots[p.id] || null,
        descriptor: {
          challenge: 'readYourBookshelf',
          promptId: p.id,
          currentBookId: rybSlots[p.id] || null
        }
      });
    });

    // 6. 2027 Journey Through Time
    const jttMonths = ledger.journeyThroughTime?.months || {};
    JOURNEY_THROUGH_TIME_MONTHS.forEach((m) => {
      const entry = jttMonths[m.id] || {};
      rows.push({
        uid: `jtt-${m.id}-this`,
        challenge: 'journeyThroughTime',
        challengeLabel: 'Journey Through Time',
        group: `⏳ ${m.month} (This)`,
        text: m.thisOption,
        currentBookId: entry.thisBookId || null,
        descriptor: {
          challenge: 'journeyThroughTime',
          monthId: m.id,
          side: 'this',
          currentBookId: entry.thisBookId || null
        }
      });
      rows.push({
        uid: `jtt-${m.id}-that`,
        challenge: 'journeyThroughTime',
        challengeLabel: 'Journey Through Time',
        group: `⏳ ${m.month} (That)`,
        text: m.thatOption,
        currentBookId: entry.thatBookId || null,
        descriptor: {
          challenge: 'journeyThroughTime',
          monthId: m.id,
          side: 'that',
          currentBookId: entry.thatBookId || null
        }
      });
    });

    return rows;
  }, [ledger, romanceopolySpaces, selectedBookId]);

  const matchedCountForBook = useMemo(
    () => allPromptRows.filter((r) => r.currentBookId === selectedBookId).length,
    [allPromptRows, selectedBookId]
  );

  const visibleRows = allPromptRows.filter((r) => {
    if (challengeTab !== 'all' && r.challenge !== challengeTab) return false;
    if (showOnlyUnfilled && r.currentBookId && r.currentBookId !== selectedBookId) return false;
    if (promptFilter.trim()) {
      const q = promptFilter.toLowerCase();
      if (
        !r.text.toLowerCase().includes(q) &&
        !r.group.toLowerCase().includes(q) &&
        !r.challengeLabel.toLowerCase().includes(q)
      ) {
        return false;
      }
    }
    return true;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#2A211C]/60 p-4 backdrop-blur-xs">
      <div className="storybook-card flex max-h-[90vh] w-full max-w-3xl flex-col rounded-2xl p-5 sm:p-6 shadow-2xl space-y-4">
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-3 border-b border-[#E6DCCB] pb-3">
          <div>
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-[#C59B27]" />
              <h3 className="font-display text-lg sm:text-xl font-bold text-[#1E3A2F]">
                Match This Book Everywhere
              </h3>
            </div>
            <p className="mt-0.5 text-xs text-[#6B5B50]">
              Check off every prompt this book fulfills across all 6 readathons in one sweep.
            </p>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-[#6B5B50] hover:bg-[#FAF6F0]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Book Selector & Combo Counter */}
        <div className="flex flex-col gap-3 rounded-xl border border-[#C59B27]/50 bg-[#FAF4E4]/70 p-3.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex-1">
            <label className="block text-[10px] font-bold uppercase tracking-wider text-[#7C5229]">
              Selected Book from Your Shelf
            </label>
            <select
              value={selectedBookId}
              onChange={(e) => setSelectedBookId(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#E6DCCB] bg-[#FFFDF9] px-3 py-2 text-xs sm:text-sm font-bold text-[#1E3A2F] focus:border-[#C59B27] focus:outline-none"
            >
              {allBooks.map((bk) => (
                <option key={bk.id} value={bk.id}>
                  {bk.title} {bk.author ? `— ${bk.author}` : ''} ({bk.status})
                </option>
              ))}
            </select>
          </div>

          {selectedBook && (
            <div className="shrink-0 rounded-xl border border-[#C59B27] bg-[#1E3A2F] px-4 py-2 text-center text-[#FFFDF9]">
              <div className="text-[10px] uppercase tracking-wider text-[#E6B84C]">
                Active Combo
              </div>
              <div className="font-display text-xl font-bold">
                {matchedCountForBook}× Prompts
              </div>
            </div>
          )}
        </div>

        {/* Challenge Filter Pills + Search */}
        <div className="space-y-2">
          <div className="flex gap-1.5 overflow-x-auto pb-1">
            {CHALLENGE_FILTERS.map((cf) => (
              <button
                key={cf.id}
                onClick={() => setChallengeTab(cf.id)}
                className={`shrink-0 rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                  challengeTab === cf.id
                    ? 'bg-[#8B3A4A] text-white'
                    : 'bg-[#FAF6F0] border border-[#E6DCCB] text-[#5C4D43] hover:border-[#8B3A4A]'
                }`}
              >
                {cf.label}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#6B5B50]" />
              <input
                value={promptFilter}
                onChange={(e) => setPromptFilter(e.target.value)}
                placeholder="Search prompts by keyword (e.g. winter, standalone, cover, dual POV)..."
                className="w-full rounded-xl border border-[#E6DCCB] bg-[#FAF6F0] pl-8 pr-3 py-1.5 text-xs focus:border-[#C59B27] focus:bg-[#FFFDF9] focus:outline-none"
              />
            </div>

            <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5C4D43] cursor-pointer">
              <input
                type="checkbox"
                checked={showOnlyUnfilled}
                onChange={(e) => setShowOnlyUnfilled(e.target.checked)}
                className="rounded border-[#E6DCCB] text-[#1E3A2F]"
              />
              <span>Hide prompts filled by other books</span>
            </label>
          </div>
        </div>

        {/* Scrollable Prompts Checklist */}
        <div className="flex-1 overflow-y-auto space-y-1.5 pr-1">
          {visibleRows.length === 0 ? (
            <div className="py-10 text-center text-xs text-[#6B5B50]">
              <BookOpen className="mx-auto mb-2 h-6 w-6 text-[#C59B27]" />
              No prompts match your current search filter.
            </div>
          ) : (
            visibleRows.map((row) => {
              const isMatchedToThis = row.currentBookId === selectedBookId;
              const otherBook =
                row.currentBookId && row.currentBookId !== selectedBookId
                  ? ledger.books[row.currentBookId]
                  : null;

              return (
                <button
                  key={row.uid}
                  type="button"
                  onClick={() => onTogglePrompt(selectedBookId, row.descriptor)}
                  className={`flex w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left transition ${
                    isMatchedToThis
                      ? 'border-[#2E6F40] bg-[#EDF3F0] ring-1 ring-[#2E6F40]/30'
                      : 'border-[#E6DCCB] bg-[#FFFDF9] hover:border-[#C59B27] hover:bg-[#FAF6F0]'
                  }`}
                >
                  <div className="flex items-start gap-2.5 min-w-0">
                    <div
                      className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                        isMatchedToThis
                          ? 'border-[#1E3A2F] bg-[#1E3A2F] text-white'
                          : 'border-[#C59B27] bg-white'
                      }`}
                    >
                      {isMatchedToThis && <Check className="h-3 w-3" />}
                    </div>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#8B3A4A]">
                          {row.challengeLabel}
                        </span>
                        <span className="text-[10px] text-[#6B5B50]">• {row.group}</span>
                        {row.isSmartMatch && (
                          <span className="rounded-full bg-[#FAF4E4] border border-[#C59B27] px-2 py-0.2 text-[9px] font-bold text-[#7C5229]">
                            ✨ Title Match
                          </span>
                        )}
                      </div>
                      <div className="mt-0.5 text-xs font-medium text-[#2A211C]">{row.text}</div>
                    </div>
                  </div>

                  <div className="shrink-0 text-right">
                    {isMatchedToThis ? (
                      <span className="rounded-full bg-[#2E6F40] px-2.5 py-0.5 text-[10px] font-bold text-white">
                        Matched ✓
                      </span>
                    ) : otherBook ? (
                      <span className="rounded-full bg-[#FAF6F0] border border-[#E6DCCB] px-2 py-0.5 text-[10px] text-[#6B5B50]">
                        Swap: {otherBook.title.slice(0, 18)}
                        {otherBook.title.length > 18 ? '…' : ''}
                      </span>
                    ) : (
                      <span className="text-[11px] font-semibold text-[#1E3A2F]">+ Match</span>
                    )}
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-[#E6DCCB] pt-3">
          <span className="text-xs text-[#6B5B50]">
            Tip: Click any prompt again to unmatch it.
          </span>
          <button
            onClick={onClose}
            className="rounded-xl bg-[#1E3A2F] px-5 py-2 text-xs font-semibold text-[#FFFDF9]"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}