import { useState } from 'react';
import {
  Award,
  CheckCircle2,
  Clock,
  Circle,
  Plus,
  Sparkles,
  Star,
  Ticket,
  X
} from 'lucide-react';
import { PROBABLY_READING_CHAPTERS } from '../../data/partyChallengesData';

export default function ProbablyReadingSection({
  ledger,
  probablyReadingStats,
  onAssignClick,
  onClearSlot,
  onToggleBookStatus
}) {
  const [chapterView, setChapterView] = useState('all'); // 'all' | 'open' | 'closed' | chapterId
  const [showTrinketTin, setShowTrinketTin] = useState(true);

  const slots = ledger.probablyReading?.slots || {};

  const visibleChapters = PROBABLY_READING_CHAPTERS.filter((ch) => {
    const isClosed = probablyReadingStats.closedChapters.some((c) => c.chapterId === ch.id);
    if (chapterView === 'open') return !isClosed;
    if (chapterView === 'closed') return isClosed;
    if (chapterView !== 'all') return ch.id === chapterView;
    return true;
  });

  return (
    <main className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8 space-y-6">
      {/* Challenge Overview & Scoreboard */}
      <section className="storybook-card rounded-2xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C59B27]/50 bg-[#FAF4E4] px-3 py-1 text-xs font-semibold text-[#7C5229]">
              <Star className="h-3.5 w-3.5 fill-[#C59B27] text-[#C59B27]" />
              <span>Probably Reading Challenge • by @readingwithmichaela</span>
            </div>
            <h2 className="font-display text-2xl font-bold text-[#1E3A2F] sm:text-3xl">
              Star Cards, Book Passes &amp; Trinket Tin
            </h2>
            <p className="font-editorial italic text-xs sm:text-sm text-[#6B5B50]">
              1 prompt = 1 Gold Star • Close all prompts in a chapter = 1 Collectible Trinket. Close just 1 chapter to consider the challenge complete!
            </p>
          </div>

          {/* 4 Live Metric Cards */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:w-[490px] shrink-0">
            <div className="rounded-xl border border-[#C59B27]/50 bg-gradient-to-b from-[#FFFDF9] to-[#FAF4E4] p-3 text-center">
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#7C5229]">
                Gold Stars
              </div>
              <div className="mt-1 font-display text-2xl font-bold text-[#1E3A2F]">
                {probablyReadingStats.goldStars}
                <span className="text-xs font-normal text-[#6B5B50]">/70</span>
              </div>
              <div className="text-[10px] text-[#6B5B50]">1 Star / Prompt</div>
            </div>

            <div className="rounded-xl border border-[#8B3A4A]/30 bg-gradient-to-b from-[#FFFDF9] to-[#F9EFF1] p-3 text-center">
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#8B3A4A]">
                Trinket Tin
              </div>
              <div className="mt-1 font-display text-2xl font-bold text-[#8B3A4A]">
                {probablyReadingStats.trinketsCount}
                <span className="text-xs font-normal text-[#6B5B50]">/16</span>
              </div>
              <div className="text-[10px] text-[#6B5B50]">
                {probablyReadingStats.isChallengeComplete ? '✨ Challenge Done!' : '1 Closed Ch. = Done'}
              </div>
            </div>

            <div className="rounded-xl border border-[#1E3A2F]/25 bg-gradient-to-b from-[#FFFDF9] to-[#EDF3F0] p-3 text-center">
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#1E3A2F]">
                Book Passes
              </div>
              <div className="mt-1 font-display text-2xl font-bold text-[#1E3A2F]">
                {probablyReadingStats.passesRemaining}
              </div>
              <div className="text-[10px] text-[#6B5B50]">
                5 + {probablyReadingStats.bonusPassesEarned} earned ({probablyReadingStats.passesUsed} used)
              </div>
            </div>

            <div className="rounded-xl border border-[#E6DCCB] bg-[#FAF6F0] p-3 text-center">
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#5C4D43]">
                Slots Filled
              </div>
              <div className="mt-1 font-display text-2xl font-bold text-[#2A211C]">
                {probablyReadingStats.assignedCount}
                <span className="text-xs font-normal text-[#6B5B50]">/70</span>
              </div>
              <div className="text-[10px] text-[#6B5B50]">TBR &amp; Completed</div>
            </div>
          </div>
        </div>

        {/* Pass Rules Callout + Trinket Tin Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E6DCCB] bg-[#FAF6F0] px-4 py-2.5 text-xs text-[#4A3E36]">
          <div className="flex items-center gap-2">
            <Ticket className="h-4 w-4 text-[#C59B27] shrink-0" />
            <span>
              <strong>Pass Rule:</strong> Use a Book Pass to count 1 book across multiple prompts in{' '}
              <em>different</em> chapters (max 1 prompt per chapter). Every 5 completed prompts earns +1 extra Pass!
            </span>
          </div>
          <button
            onClick={() => setShowTrinketTin((s) => !s)}
            className="font-semibold text-[#8B3A4A] hover:underline"
          >
            {showTrinketTin ? 'Hide Trinket Tin' : 'Show Trinket Tin (16)'}
          </button>
        </div>

        {/* Visual Collectible Trinket Tin */}
        {showTrinketTin && (
          <div className="rounded-2xl border border-[#C59B27]/40 bg-gradient-to-br from-[#FFFDF9] to-[#FAF4E4]/60 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Award className="h-4 w-4 text-[#C59B27]" />
                <h3 className="font-display text-xs sm:text-sm font-bold text-[#1E3A2F]">
                  Your Trinket Tin ({probablyReadingStats.trinketsCount} / 16 Collected)
                </h3>
              </div>
              <span className="text-[11px] text-[#6B5B50]">
                Close all prompts in a chapter to unlock its trinket
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-8">
              {PROBABLY_READING_CHAPTERS.map((ch) => {
                const unlocked = probablyReadingStats.closedChapters.some(
                  (c) => c.chapterId === ch.id
                );
                return (
                  <button
                    key={ch.id}
                    onClick={() => setChapterView(ch.id)}
                    title={`Ch.${ch.number}: ${ch.trinket.name}`}
                    className={`flex flex-col items-center rounded-xl border p-2 text-center transition ${
                      unlocked
                        ? 'border-[#C59B27] bg-[#FFFDF9] shadow-sm'
                        : 'border-[#E6DCCB] bg-[#FAF6F0]/60 opacity-60'
                    }`}
                  >
                    <span className={`text-lg ${unlocked ? '' : 'grayscale'}`}>
                      {ch.trinket.icon}
                    </span>
                    <span className="mt-1 line-clamp-1 text-[10px] font-bold text-[#1E3A2F]">
                      {ch.trinket.name}
                    </span>
                    <span className="text-[9px] text-[#6B5B50]">Ch. {ch.number}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* Chapter Filter Pills */}
      <div className="flex flex-wrap items-center gap-1.5">
        {[
          { id: 'all', label: 'All 16 Chapters' },
          { id: 'open', label: 'Open Chapters' },
          { id: 'closed', label: `Closed (${probablyReadingStats.trinketsCount})` }
        ].map((pill) => (
          <button
            key={pill.id}
            onClick={() => setChapterView(pill.id)}
            className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
              chapterView === pill.id
                ? 'bg-[#1E3A2F] text-[#FFFDF9]'
                : 'storybook-card text-[#5C4D43] hover:border-[#C59B27]'
            }`}
          >
            {pill.label}
          </button>
        ))}

        <select
          value={chapterView}
          onChange={(e) => setChapterView(e.target.value)}
          className="rounded-xl border border-[#E6DCCB] bg-[#FFFDF9] px-3 py-1.5 text-xs font-semibold text-[#2A211C]"
        >
          <option value="all">Jump to Chapter...</option>
          {PROBABLY_READING_CHAPTERS.map((ch) => (
            <option key={ch.id} value={ch.id}>
              {ch.title} ({ch.prompts.length} prompts)
            </option>
          ))}
        </select>
      </div>

      {/* Chapters Grid */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {visibleChapters.map((ch) => {
          const doneCount = ch.prompts.filter(
            (p) => slots[p.id] && ledger.books[slots[p.id]]?.status === 'completed'
          ).length;
          const isClosed = doneCount === ch.prompts.length;

          return (
            <section
              key={ch.id}
              className={`storybook-card rounded-2xl p-5 space-y-3.5 transition ${
                isClosed ? 'border-[#C59B27] ring-1 ring-[#C59B27]/40' : ''
              }`}
            >
              <div className="flex items-start justify-between gap-2 border-b border-[#E6DCCB] pb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-display text-base font-bold text-[#1E3A2F]">{ch.title}</h3>
                    {isClosed && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#C59B27] px-2.5 py-0.5 text-[10px] font-bold text-[#2A211C]">
                        <Sparkles className="h-3 w-3" />
                        <span>Trinket Unlocked!</span>
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-[11px] text-[#6B5B50]">{ch.note}</p>
                </div>

                <div className="shrink-0 text-right">
                  <span className="rounded-full bg-[#FAF4E4] border border-[#C59B27]/40 px-2.5 py-0.5 text-xs font-bold text-[#7C5229]">
                    ⭐ {doneCount}/{ch.prompts.length}
                  </span>
                  <div className="mt-1 text-[10px] text-[#6B5B50]">
                    {ch.trinket.icon} {ch.trinket.name}
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                {ch.prompts.map((p) => {
                  const bookId = slots[p.id];
                  const book = bookId ? ledger.books[bookId] : null;
                  const usesPass = bookId && (probablyReadingStats.bookUsageCounts[bookId] || 0) > 1;

                  return (
                    <div
                      key={p.id}
                      className="flex flex-col gap-2 rounded-xl border border-[#E6DCCB] bg-[#FAF6F0]/70 px-3 py-2.5 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <Star
                          className={`h-3.5 w-3.5 shrink-0 ${
                            book?.status === 'completed'
                              ? 'fill-[#C59B27] text-[#C59B27]'
                              : 'text-[#D6CBB8]'
                          }`}
                        />
                        <span className="text-xs font-medium text-[#2A211C]">{p.text}</span>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        {usesPass && (
                          <span
                            title="Uses a Book Pass (counted across multiple chapters)"
                            className="rounded-md bg-[#FAF4E4] border border-[#C59B27]/50 px-1.5 py-0.5 text-[10px] font-bold text-[#7C5229]"
                          >
                            🎟️ Pass
                          </span>
                        )}

                        {book ? (
                          <div className="flex items-center gap-1.5 rounded-lg border border-[#E6DCCB] bg-[#FFFDF9] px-2.5 py-1">
                            <button
                              onClick={() => onToggleBookStatus(book.id)}
                              className="flex items-center gap-1.5 text-xs font-semibold text-[#1E3A2F]"
                            >
                              {book.status === 'completed' ? (
                                <CheckCircle2 className="h-3.5 w-3.5 text-[#2E6F40]" />
                              ) : book.status === 'reading' ? (
                                <Clock className="h-3.5 w-3.5 text-[#C59B27]" />
                              ) : (
                                <Circle className="h-3.5 w-3.5 text-[#8B3A4A]" />
                              )}
                              <span className="max-w-[140px] truncate">{book.title}</span>
                            </button>
                            <button
                              onClick={() => onClearSlot(ch.id, p.id)}
                              className="text-[#6B5B50] hover:text-[#8B3A4A]"
                              title="Remove from prompt"
                            >
                              <X className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() =>
                              onAssignClick({
                                challenge: 'probablyReading',
                                chapterId: ch.id,
                                promptId: p.id,
                                prompt: `Probably Reading (${ch.title}): ${p.text}`
                              })
                            }
                            className="inline-flex items-center gap-1 rounded-lg border border-dashed border-[#C59B27] bg-[#FFFDF9] px-2.5 py-1 text-xs font-semibold text-[#1E3A2F] hover:bg-[#FAF6F0]"
                          >
                            <Plus className="h-3 w-3" />
                            <span>Assign Book</span>
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </main>
  );
}