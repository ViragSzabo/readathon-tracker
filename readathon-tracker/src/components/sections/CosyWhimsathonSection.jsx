import { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Circle,
  Coffee,
  Plus,
  Scroll,
  Sparkles,
  Users,
  X
} from 'lucide-react';
import {
  COSY_WHIMSATHON_PROLOGUE,
  COSY_WHIMSATHON_CHARACTERS,
  COSY_WHIMSATHON_MONTHS
} from '../../data/partyChallengesData';

export default function CosyWhimsathonSection({
  ledger,
  cosyWhimsathonStats,
  onAssignClick,
  onClearSlot,
  onToggleBookStatus
}) {
  const [showLore, setShowLore] = useState(false);
  const monthsData = ledger.cosyWhimsathon?.months || {};

  return (
    <main className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8 space-y-6">
      {/* Whimsimere Bookstore Banner */}
      <section className="storybook-card rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#2E6F40]/30 bg-[#EDF3F0] px-3 py-1 text-xs font-semibold text-[#1E3A2F]">
              <Coffee className="h-3.5 w-3.5" />
              <span>A Cosy Whimsathon 2027 • Hosted by @chellesofbooks</span>
            </div>
            <h2 className="font-display text-2xl font-bold text-[#1E3A2F] sm:text-3xl">
              Reopening the Whimsimere Bookstore
            </h2>
            <p className="font-editorial italic text-xs sm:text-sm text-[#6B5B50]">
              Choose one prompt each month to steer your retired mage&apos;s cosy storyline—or complete both! (2027 full reads only; no DNFs.)
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="rounded-xl border border-[#C59B27]/50 bg-[#FAF4E4] px-4 py-3 text-center">
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#7C5229]">
                Story Chapters
              </div>
              <div className="font-display text-2xl font-bold text-[#1E3A2F]">
                {cosyWhimsathonStats.monthsCompleted}
                <span className="text-xs font-normal text-[#6B5B50]">/12</span>
              </div>
            </div>

            <div className="rounded-xl border border-[#8B3A4A]/30 bg-[#F9EFF1] px-4 py-3 text-center">
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#8B3A4A]">
                Prompts Read
              </div>
              <div className="font-display text-2xl font-bold text-[#8B3A4A]">
                {cosyWhimsathonStats.totalPromptsCompleted}
                <span className="text-xs font-normal text-[#6B5B50]">/24</span>
              </div>
            </div>

            <button
              onClick={() => setShowLore((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E6DCCB] bg-[#FAF6F0] px-3.5 py-2.5 text-xs font-semibold text-[#1E3A2F] hover:border-[#C59B27]"
            >
              <Scroll className="h-4 w-4 text-[#C59B27]" />
              <span>{showLore ? 'Hide Prologue & Cast' : 'Read Prologue & Cast'}</span>
            </button>
          </div>
        </div>

        {/* Collapsible Prologue & Characters */}
        {showLore && (
          <div className="grid grid-cols-1 gap-4 rounded-xl border border-[#E6DCCB] bg-[#FAF6F0] p-4 lg:grid-cols-2">
            <div className="space-y-2">
              <h3 className="font-display text-xs font-bold uppercase tracking-wider text-[#8B3A4A]">
                The Story — Prologue
              </h3>
              <p className="font-editorial text-xs leading-relaxed text-[#2A211C]">
                {COSY_WHIMSATHON_PROLOGUE}
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="font-display text-xs font-bold uppercase tracking-wider text-[#1E3A2F] flex items-center gap-1.5">
                <Users className="h-3.5 w-3.5" />
                <span>Townspeople of Whimsimere</span>
              </h3>
              <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                {COSY_WHIMSATHON_CHARACTERS.map((char) => (
                  <div
                    key={char.name}
                    className="rounded-lg border border-[#E6DCCB] bg-[#FFFDF9] px-2.5 py-1.5 text-[11px]"
                  >
                    <span className="font-bold text-[#1E3A2F]">
                      {char.icon} {char.name}:
                    </span>{' '}
                    <span className="text-[#5C4D43]">{char.role}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </section>

      {/* 12 Monthly Story Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {COSY_WHIMSATHON_MONTHS.map((m) => {
          const entry = monthsData[m.id] || {};
          const bookA = entry.pathABookId ? ledger.books[entry.pathABookId] : null;
          const bookB = entry.pathBBookId ? ledger.books[entry.pathBBookId] : null;
          const isRestored =
            bookA?.status === 'completed' || bookB?.status === 'completed';

          return (
            <section
              key={m.id}
              className={`storybook-card rounded-2xl p-5 space-y-3.5 ${
                isRestored ? 'border-[#2E6F40]/50 bg-gradient-to-b from-[#FFFDF9] to-[#F4F9F6]' : ''
              }`}
            >
              <div className="flex items-start justify-between gap-2 border-b border-[#E6DCCB] pb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-lg bg-[#1E3A2F] px-2.5 py-0.5 font-display text-xs font-bold text-[#E6B84C]">
                      {m.month}
                    </span>
                    <span className="text-[11px] font-semibold text-[#7C5229]">
                      {m.restorationTask}
                    </span>
                  </div>
                  <h3 className="mt-1.5 font-editorial text-base font-bold text-[#2A211C]">
                    {m.question}
                  </h3>
                </div>

                {isRestored && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#2E6F40] px-2.5 py-0.5 text-[10px] font-bold text-white shrink-0">
                    <Sparkles className="h-3 w-3" />
                    <span>Chapter Done</span>
                  </span>
                )}
              </div>

              {/* Path A & Path B */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {[
                  { key: 'pathABookId', label: 'Choice A', data: m.pathA, book: bookA },
                  { key: 'pathBBookId', label: 'Choice B', data: m.pathB, book: bookB }
                ].map((choice) => (
                  <div
                    key={choice.key}
                    className={`flex flex-col justify-between rounded-xl border p-3 space-y-2.5 ${
                      choice.book
                        ? 'border-[#C59B27] bg-[#FAF6F0]'
                        : 'border-[#E6DCCB] bg-[#FFFDF9]'
                    }`}
                  >
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#8B3A4A]">
                        {choice.label}
                      </span>
                      <p className="mt-0.5 font-editorial italic text-xs font-semibold text-[#1E3A2F]">
                        &ldquo;{choice.data.story}&rdquo;
                      </p>
                      <p className="mt-1 text-xs text-[#4A3E36]">{choice.data.prompt}</p>
                    </div>

                    {choice.book ? (
                      <div className="flex items-center justify-between gap-1.5 rounded-lg border border-[#E6DCCB] bg-[#FFFDF9] px-2.5 py-1.5">
                        <button
                          onClick={() => onToggleBookStatus(choice.book.id)}
                          className="flex items-center gap-1.5 text-left text-xs font-semibold text-[#1E3A2F] truncate"
                        >
                          {choice.book.status === 'completed' ? (
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#2E6F40]" />
                          ) : choice.book.status === 'reading' ? (
                            <Clock className="h-3.5 w-3.5 shrink-0 text-[#C59B27]" />
                          ) : (
                            <Circle className="h-3.5 w-3.5 shrink-0 text-[#8B3A4A]" />
                          )}
                          <span className="truncate">{choice.book.title}</span>
                        </button>
                        <button
                          onClick={() => onClearSlot(m.id, choice.key)}
                          className="text-[#6B5B50] hover:text-[#8B3A4A]"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() =>
                          onAssignClick({
                            challenge: 'cosyWhimsathon',
                            monthId: m.id,
                            pathKey: choice.key,
                            prompt: `Whimsathon ${m.month} (${choice.label}): ${choice.data.prompt}`
                          })
                        }
                        className="inline-flex items-center justify-center gap-1 rounded-lg border border-dashed border-[#C59B27] py-1.5 text-[11px] font-semibold text-[#1E3A2F] hover:bg-[#FAF6F0]"
                      >
                        <Plus className="h-3 w-3" />
                        <span>Choose Path</span>
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </main>
  );
}