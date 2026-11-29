import { useState } from 'react';
import {
  AlertTriangle,
  BookMarked,
  CheckCircle2,
  Clock,
  Circle,
  Plus,
  Sparkles,
  X
} from 'lucide-react';
import { READ_YOUR_BOOKSHELF_PROMPTS } from '../../data/partyChallengesData';
import { getGrammarMatchingBooks } from '../../utils/ledgerMetrics';

export default function ReadYourBookshelfSection({
  ledger,
  readYourBookshelfStats,
  onAssignClick,
  onQuickAssign,
  onClearSlot,
  onToggleBookStatus
}) {
  const [openHintsId, setOpenHintsId] = useState(null);
  const slots = ledger.readYourBookshelf?.slots || {};

  return (
    <main className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8 space-y-6">
      {/* Header Banner */}
      <section className="storybook-card rounded-2xl p-5 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#8B3A4A]/30 bg-[#F9EFF1] px-3 py-1 text-xs font-semibold text-[#8B3A4A]">
              <BookMarked className="h-3.5 w-3.5" />
              <span>2027 Read Your Bookshelf • Hosted by Chantel Reads All Day</span>
            </div>
            <h2 className="font-display text-2xl font-bold text-[#1E3A2F] sm:text-3xl">
              The Grammar Games (Title-Only Prompts)
            </h2>
            <p className="font-editorial italic text-xs sm:text-sm text-[#6B5B50]">
              Complete in any order using 12 distinct books—every prompt is based solely on the words or punctuation in the book&apos;s title!
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="rounded-xl border border-[#C59B27]/50 bg-[#FAF4E4] px-4 py-3 text-center">
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#7C5229]">
                Grammar Prompts
              </div>
              <div className="font-display text-2xl font-bold text-[#1E3A2F]">
                {readYourBookshelfStats.completedCount}
                <span className="text-xs font-normal text-[#6B5B50]">/12</span>
              </div>
            </div>

            <div className="rounded-xl border border-[#E6DCCB] bg-[#FAF6F0] px-4 py-3 text-center">
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#5C4D43]">
                Planned / Read
              </div>
              <div className="font-display text-2xl font-bold text-[#8B3A4A]">
                {readYourBookshelfStats.assignedCount}
                <span className="text-xs font-normal text-[#6B5B50]">/12</span>
              </div>
            </div>
          </div>
        </div>

        {readYourBookshelfStats.duplicateBookIds.length > 0 && (
          <div className="mt-4 flex items-center gap-2 rounded-xl border border-[#8B3A4A]/40 bg-[#F9EFF1] px-4 py-2.5 text-xs text-[#8B3A4A]">
            <AlertTriangle className="h-4 w-4 shrink-0" />
            <span>
              <strong>Rule Reminder:</strong> One of your books is assigned to more than one prompt inside Read Your Bookshelf. Chantel&apos;s rules ask for 12 different books here (though each book can still double-dip with your other readathons!).
            </span>
          </div>
        )}
      </section>

      {/* 12 Grammar Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {READ_YOUR_BOOKSHELF_PROMPTS.map((p, idx) => {
          const bookId = slots[p.id];
          const book = bookId ? ledger.books[bookId] : null;
          const matchingShelfBooks = getGrammarMatchingBooks(ledger.books, p.id);
          const showHints = openHintsId === p.id;

          return (
            <div
              key={p.id}
              className={`storybook-card flex flex-col justify-between rounded-2xl p-4 space-y-3 ${
                book?.status === 'completed' ? 'border-[#2E6F40]/50 bg-[#F7FBF8]' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-lg bg-[#1E3A2F] px-2.5 py-0.5 font-display text-xs font-bold text-[#E6B84C]">
                    #{idx + 1} • {p.month}
                  </span>
                  {matchingShelfBooks.length > 0 && !book && (
                    <button
                      onClick={() => setOpenHintsId(showHints ? null : p.id)}
                      className="inline-flex items-center gap-1 rounded-full bg-[#FAF4E4] border border-[#C59B27]/50 px-2 py-0.5 text-[10px] font-bold text-[#7C5229] hover:brightness-95"
                    >
                      <Sparkles className="h-3 w-3" />
                      <span>{matchingShelfBooks.length} Shelf Match</span>
                    </button>
                  )}
                </div>

                <h3 className="mt-2.5 font-editorial text-base font-bold text-[#2A211C]">
                  {p.rule}
                </h3>
                <p className="mt-1 text-xs text-[#6B5B50]">{p.example}</p>

                {/* Auto-detected Shelf Matches */}
                {showHints && matchingShelfBooks.length > 0 && (
                  <div className="mt-2.5 rounded-xl border border-[#C59B27]/40 bg-[#FAF6F0] p-2.5 space-y-1.5">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-[#7C5229]">
                      Matching Titles Already on Your Shelf:
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {matchingShelfBooks.slice(0, 6).map((mb) => (
                        <button
                          key={mb.id}
                          onClick={() => {
                            onQuickAssign(p.id, mb.id);
                            setOpenHintsId(null);
                          }}
                          className="rounded-md border border-[#E6DCCB] bg-[#FFFDF9] px-2 py-0.5 text-[11px] font-semibold text-[#1E3A2F] hover:border-[#C59B27]"
                        >
                          + {mb.title}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="pt-2 border-t border-[#E6DCCB]">
                {book ? (
                  <div className="flex items-center justify-between gap-2 rounded-xl border border-[#E6DCCB] bg-[#FAF6F0] px-3 py-2">
                    <button
                      onClick={() => onToggleBookStatus(book.id)}
                      className="flex items-center gap-1.5 text-left text-xs font-semibold text-[#1E3A2F] truncate"
                    >
                      {book.status === 'completed' ? (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#2E6F40]" />
                      ) : book.status === 'reading' ? (
                        <Clock className="h-4 w-4 shrink-0 text-[#C59B27]" />
                      ) : (
                        <Circle className="h-4 w-4 shrink-0 text-[#8B3A4A]" />
                      )}
                      <span className="truncate">{book.title}</span>
                    </button>
                    <button
                      onClick={() => onClearSlot(p.id)}
                      className="text-[#6B5B50] hover:text-[#8B3A4A]"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() =>
                      onAssignClick({
                        challenge: 'readYourBookshelf',
                        promptId: p.id,
                        prompt: `Read Your Bookshelf (${p.month}): ${p.rule}`
                      })
                    }
                    className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-[#C59B27] bg-[#FAF6F0]/60 py-2 text-xs font-semibold text-[#1E3A2F] hover:bg-[#EDF3F0]"
                  >
                    <Plus className="h-3.5 w-3.5 text-[#C59B27]" />
                    <span>Assign Book</span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </main>
  );
}