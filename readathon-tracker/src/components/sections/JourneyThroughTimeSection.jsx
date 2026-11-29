import {
  CheckCircle2,
  Clock,
  Circle,
  Hourglass,
  Plus,
  Sparkles,
  X
} from 'lucide-react';
import { JOURNEY_THROUGH_TIME_MONTHS } from '../../data/partyChallengesData';

export default function JourneyThroughTimeSection({
  ledger,
  journeyThroughTimeStats,
  onSelectSide,
  onAssignClick,
  onClearSlot,
  onToggleBookStatus
}) {
  const monthsData = ledger.journeyThroughTime?.months || {};

  return (
    <main className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8 space-y-6">
      {/* Header Banner */}
      <section className="storybook-card rounded-2xl p-5 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#7C5229]/30 bg-[#F7F1E8] px-3 py-1 text-xs font-semibold text-[#7C5229]">
              <Hourglass className="h-3.5 w-3.5" />
              <span>2027 Journey Through Time • Hosted by Alma&apos;s Book Journey</span>
            </div>
            <h2 className="font-display text-2xl font-bold text-[#1E3A2F] sm:text-3xl">
              Historical &ldquo;This or That&rdquo; Era Duels
            </h2>
            <p className="font-editorial italic text-xs sm:text-sm text-[#6B5B50]">
              Each month presents two historical eras or themes—pick your favorite side of history (or complete both!).
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="rounded-xl border border-[#C59B27]/50 bg-[#FAF4E4] px-4 py-3 text-center">
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#7C5229]">
                Months Completed
              </div>
              <div className="font-display text-2xl font-bold text-[#1E3A2F]">
                {journeyThroughTimeStats.monthsCompleted}
                <span className="text-xs font-normal text-[#6B5B50]">/12</span>
              </div>
            </div>

            <div className="rounded-xl border border-[#1E3A2F]/25 bg-[#EDF3F0] px-4 py-3 text-center">
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#1E3A2F]">
                Total Era Reads
              </div>
              <div className="font-display text-2xl font-bold text-[#1E3A2F]">
                {journeyThroughTimeStats.totalBooksCompleted}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 12 Monthly This-or-That Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {JOURNEY_THROUGH_TIME_MONTHS.map((m) => {
          const entry = monthsData[m.id] || {
            selectedSide: 'this',
            thisBookId: null,
            thatBookId: null
          };
          const thisBook = entry.thisBookId ? ledger.books[entry.thisBookId] : null;
          const thatBook = entry.thatBookId ? ledger.books[entry.thatBookId] : null;
          const isMonthComplete =
            thisBook?.status === 'completed' || thatBook?.status === 'completed';

          return (
            <section
              key={m.id}
              className={`storybook-card flex flex-col justify-between rounded-2xl p-4 space-y-3.5 ${
                isMonthComplete ? 'border-[#2E6F40]/50 bg-[#F7FBF8]' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-lg bg-[#7C5229] px-2.5 py-0.5 font-display text-xs font-bold text-[#FFFDF9]">
                    {m.month}
                  </span>
                  {isMonthComplete ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#2E6F40] px-2 py-0.5 text-[10px] font-bold text-white">
                      <Sparkles className="h-3 w-3" />
                      <span>Era Logged</span>
                    </span>
                  ) : (
                    <span className="text-[11px] font-semibold text-[#6B5B50]">{m.theme}</span>
                  )}
                </div>

                {/* Interactive This vs That Switcher */}
                <div className="mt-3 grid grid-cols-2 gap-1.5 rounded-xl border border-[#E6DCCB] bg-[#FAF6F0] p-1">
                  <button
                    onClick={() => onSelectSide(m.id, 'this')}
                    className={`rounded-lg px-2 py-1.5 text-left text-xs transition ${
                      entry.selectedSide === 'this'
                        ? 'bg-[#1E3A2F] font-bold text-[#FFFDF9] shadow-xs'
                        : 'text-[#5C4D43] hover:text-[#2A211C]'
                    }`}
                  >
                    <span className="block text-[9px] uppercase tracking-wider opacity-75">
                      This
                    </span>
                    <span className="line-clamp-2 leading-tight">{m.thisOption}</span>
                  </button>

                  <button
                    onClick={() => onSelectSide(m.id, 'that')}
                    className={`rounded-lg px-2 py-1.5 text-left text-xs transition ${
                      entry.selectedSide === 'that'
                        ? 'bg-[#8B3A4A] font-bold text-[#FFFDF9] shadow-xs'
                        : 'text-[#5C4D43] hover:text-[#2A211C]'
                    }`}
                  >
                    <span className="block text-[9px] uppercase tracking-wider opacity-75">
                      That
                    </span>
                    <span className="line-clamp-2 leading-tight">{m.thatOption}</span>
                  </button>
                </div>
              </div>

              {/* Book Slots for This & That */}
              <div className="space-y-2 border-t border-[#E6DCCB] pt-2.5">
                {[
                  { side: 'this', label: m.thisOption, book: thisBook },
                  { side: 'that', label: m.thatOption, book: thatBook }
                ].map((slot) => {
                  const isFocused = entry.selectedSide === slot.side;
                  if (!isFocused && !slot.book) return null;

                  return (
                    <div key={slot.side} className="space-y-1">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-[#6B5B50]">
                        {slot.side === 'this' ? 'This:' : 'That:'} {slot.label}
                      </div>
                      {slot.book ? (
                        <div className="flex items-center justify-between gap-2 rounded-xl border border-[#E6DCCB] bg-[#FAF6F0] px-2.5 py-1.5">
                          <button
                            onClick={() => onToggleBookStatus(slot.book.id)}
                            className="flex items-center gap-1.5 text-left text-xs font-semibold text-[#1E3A2F] truncate"
                          >
                            {slot.book.status === 'completed' ? (
                              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#2E6F40]" />
                            ) : slot.book.status === 'reading' ? (
                              <Clock className="h-3.5 w-3.5 shrink-0 text-[#C59B27]" />
                            ) : (
                              <Circle className="h-3.5 w-3.5 shrink-0 text-[#8B3A4A]" />
                            )}
                            <span className="truncate">{slot.book.title}</span>
                          </button>
                          <button
                            onClick={() => onClearSlot(m.id, slot.side)}
                            className="text-[#6B5B50] hover:text-[#8B3A4A]"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() =>
                            onAssignClick({
                              challenge: 'journeyThroughTime',
                              monthId: m.id,
                              side: slot.side,
                              prompt: `Journey Through Time (${m.month}): ${slot.label}`
                            })
                          }
                          className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-[#C59B27] bg-[#FAF6F0]/60 py-2 text-xs font-semibold text-[#1E3A2F] hover:bg-[#EDF3F0]"
                        >
                          <Plus className="h-3.5 w-3.5 text-[#C59B27]" />
                          <span>Assign {slot.side === 'this' ? 'This' : 'That'} Book</span>
                        </button>
                      )}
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