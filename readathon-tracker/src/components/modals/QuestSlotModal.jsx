import { useState } from 'react';
import { Plus, Search, X } from 'lucide-react';

/**
 * ============================================================================
 * MODAL: ASSIGN BOOK OR MOVE/SWAP BETWEEN QUESTS
 * ============================================================================
 */
export default function QuestSlotModal({
  mode,
  source,
  books,
  oyayVolumes,
  onClose,
  onSelectExistingBook,
  onCreateNewBookForSlot,
  onMoveSwapTarget
}) {
  const [filterText, setFilterText] = useState('');
  const allBooks = Object.values(books);

  const filteredBooks = allBooks.filter(
    (b) =>
      b.title.toLowerCase().includes(filterText.toLowerCase()) ||
      (b.author || '').toLowerCase().includes(filterText.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#2A211C]/60 p-4 backdrop-blur-xs">
      <div className="storybook-card w-full max-w-lg rounded-2xl p-6 space-y-4 shadow-2xl max-h-[85vh] flex flex-col">
        <div className="flex items-start justify-between gap-2 border-b border-[#E6DCCB] pb-3">
          <div>
            <h3 className="font-display text-base sm:text-lg font-bold text-[#1E3A2F]">
              {mode === 'moveswap' ? '⇄ Move or Swap Quest Book' : '📖 Assign a Book to Quest'}
            </h3>
            <p className="mt-0.5 text-xs text-[#6B5B50] line-clamp-2">{source?.prompt}</p>
          </div>
          <button onClick={onClose} className="rounded-lg p-1 text-[#6B5B50]">
            <X className="h-4 w-4" />
          </button>
        </div>

        {mode === 'moveswap' ? (
          <div className="flex-1 overflow-y-auto space-y-4 pr-1">
            <p className="text-xs text-[#5C4D43]">
              Choose a destination quest below. Empty slots will <strong>move</strong>{' '}
              <strong>&ldquo;{books[source.bookId]?.title}&rdquo;</strong>; occupied slots will{' '}
              <strong>swap</strong> the two books automatically.
            </p>
            {oyayVolumes.map((vol) => (
              <div key={vol.id} className="space-y-2">
                <div className="font-display text-xs font-bold uppercase tracking-wider text-[#8B3A4A]">
                  {vol.title}
                </div>
                {vol.chapters.map((ch) => (
                  <div key={ch.id} className="space-y-1.5">
                    <div className="text-xs font-bold text-[#1E3A2F]">{ch.title}</div>
                    {[
                      ...ch.coreQuests.map((q) => ({ ...q, sec: 'core', tag: `${q.points} pts` })),
                      ...ch.companionQuests.map((q) => ({
                        ...q,
                        sec: 'companion',
                        tag: `${q.tokens} tokens`
                      }))
                    ].map((q) => {
                      const isCurrent =
                        vol.id === source.volumeId &&
                        ch.id === source.chapterId &&
                        q.sec === source.section &&
                        q.id === source.questId;
                      if (isCurrent) return null;
                      const occupant = q.bookId ? books[q.bookId] : null;
                      return (
                        <button
                          key={q.id}
                          onClick={() =>
                            onMoveSwapTarget({
                              volumeId: vol.id,
                              chapterId: ch.id,
                              section: q.sec,
                              questId: q.id
                            })
                          }
                          className="flex w-full items-center justify-between gap-2 rounded-xl border border-[#E6DCCB] bg-[#FAF6F0] px-3 py-2 text-left text-xs transition hover:border-[#C59B27] hover:bg-[#FFF9EB]"
                        >
                          <div className="min-w-0 flex-1">
                            <div className="truncate font-medium text-[#2A211C]">{q.prompt}</div>
                            <div className="text-[10px] text-[#6B5B50]">
                              {occupant
                                ? `Occupied by "${occupant.title}" (Will Swap)`
                                : 'Empty Slot (Will Move)'}
                            </div>
                          </div>
                          <span
                            className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                              occupant
                                ? 'bg-[#F9EFF1] text-[#8B3A4A]'
                                : 'bg-[#EDF3F0] text-[#1E3A2F]'
                            }`}
                          >
                            {occupant ? '⇄ Swap' : '→ Move'}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>
            ))}
          </div>
        ) : (
          <>
            <button
              onClick={onCreateNewBookForSlot}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#1E3A2F] py-2.5 text-xs sm:text-sm font-semibold text-[#FFFDF9] shadow-sm hover:bg-[#274B3D]"
            >
              <Plus className="h-4 w-4 text-[#E6B84C]" />
              <span>Add a Brand-New Book to This Slot</span>
            </button>

            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#6B5B50]" />
              <input
                value={filterText}
                onChange={(e) => setFilterText(e.target.value)}
                placeholder="Or pick an existing book from your Shelf / TBR Pool..."
                className="w-full rounded-xl border border-[#E6DCCB] bg-[#FAF6F0] pl-8 pr-3 py-2 text-xs focus:border-[#C59B27] focus:outline-none"
              />
            </div>

            <div className="flex-1 overflow-y-auto space-y-1.5 pr-1">
              {filteredBooks.map((bk) => (
                <button
                  key={bk.id}
                  onClick={() => onSelectExistingBook(bk.id)}
                  className="flex w-full items-center justify-between gap-2 rounded-xl border border-[#E6DCCB] bg-[#FFFDF9] px-3 py-2 text-left text-xs transition hover:border-[#C59B27] hover:bg-[#FAF6F0]"
                >
                  <div className="min-w-0">
                    <div className="font-editorial font-bold text-[#1E3A2F] truncate">
                      {bk.title}
                    </div>
                    <div className="text-[10px] text-[#6B5B50]">
                      {bk.status === 'completed' ? '✅ Completed' : '📖 TBR / Reading'}
                      {bk.tag ? ` • ${bk.tag}` : ''}
                    </div>
                  </div>
                  <span className="shrink-0 rounded-lg bg-[#FAF6F0] border border-[#E6DCCB] px-2 py-1 text-[11px] font-semibold text-[#1E3A2F]">
                    Select
                  </span>
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
