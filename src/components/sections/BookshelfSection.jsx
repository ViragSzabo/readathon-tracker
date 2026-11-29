import { useState, useMemo } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Circle,
  Clock,
  Edit3,
  Plus,
  Search,
  Sparkles,
  Star,
  Trash2
} from 'lucide-react';
import { SHELF_OUTCOME_OPTIONS } from '../../data/characterDefaults';
import {
  detectBookLanguage,
  calculateLanguageAndPageStats
} from '../../utils/languagePageMetrics';

export default function BookshelfSection({
  ledger,
  setLedger,
  bookAssignmentsMap,
  shelfFilter,
  setShelfFilter,
  statusFilter,
  setStatusFilter,
  searchQuery,
  setSearchQuery,
  toggleBookStatus,
  onUpdateShelfOutcome,
  onOpenMatchEverywhere,
  setBookModal,
  handleDeleteBook
}) {
  const allBooks = Object.values(ledger.books);
const [languageFilter, setLanguageFilter] = useState(initialLanguageFilter);
useEffect(() => {
  setLanguageFilter(initialLanguageFilter || 'all');
}, [initialLanguageFilter]);
const langStats = useMemo(() => calculateLanguageAndPageStats(ledger), [ledger]);

  const filtered = allBooks.filter((bk) => {
    const assignments = bookAssignmentsMap[bk.id] || [];
    const hasOyay = assignments.some((a) => a.realm === 'oyay');
    const hasRom = assignments.some((a) => a.realm === 'romanceopoly');
    const hasParty = assignments.some((a) =>
      ['probablyReading', 'cosyWhimsathon', 'readYourBookshelf', 'journeyThroughTime'].includes(
        a.realm
      )
    );

    if (shelfFilter === 'oyay' && !hasOyay) return false;
    if (shelfFilter === 'romanceopoly' && !hasRom) return false;
    if (shelfFilter === 'party' && !hasParty) return false;
    if (shelfFilter === 'doubledip' && assignments.length < 2) return false;
    if (shelfFilter === 'unassigned' && assignments.length > 0) return false;
    if (shelfFilter === 'rehome' && !['gift', 'sell'].includes(bk.shelfOutcome)) return false;

    if (statusFilter !== 'all' && bk.status !== statusFilter) return false;
    if (languageFilter !== 'all' && detectBookLanguage(bk).language !== languageFilter) {
      return false;
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const match =
        bk.title.toLowerCase().includes(q) ||
        (bk.author || '').toLowerCase().includes(q) ||
        (bk.tag || '').toLowerCase().includes(q) ||
        (bk.notes || '').toLowerCase().includes(q);
      if (!match) return false;
    }

    return true;
  });

  return (
    <main className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8 space-y-6">
      {/* Bookshelf Overview Banner */}
      <section className="storybook-card rounded-2xl p-5 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#1E3A2F]">
              Master Bookshelf &amp; Double-Dip Registry
            </h2>
            <p className="font-editorial italic text-xs sm:text-sm text-[#6B5B50]">
              Shop your shelves, tag what to keep or gift after reading, and use &ldquo;Match Everywhere&rdquo; to double-dip one book across all 6 challenges!
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => onOpenMatchEverywhere(allBooks[0]?.id || null)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#C59B27] bg-gradient-to-b from-[#FFF9EB] to-[#F5E8C7] px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-[#2A211C] shadow-sm hover:brightness-95"
            >
              <Sparkles className="h-4 w-4 text-[#8B3A4A]" />
              <span>Match Book Everywhere</span>
            </button>
            <button
              onClick={() => setBookModal({ open: true, book: null, presetTarget: null })}
              className="inline-flex items-center gap-2 rounded-xl bg-[#1E3A2F] px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#FFFDF9] shadow-sm hover:bg-[#274B3D]"
            >
              <Plus className="h-4 w-4 text-[#E6B84C]" />
              <span>Add Book to Shelf</span>
            </button>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="mt-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'all', label: 'All Books' },
              { id: 'doubledip', label: '✨ Double-Dips (2+ Quests)' },
              { id: 'oyay', label: '🏰 OYAY' },
              { id: 'romanceopoly', label: '🎓 Romanceopoly' },
              { id: 'party', label: '🎉 2027 Party' },
              { id: 'unassigned', label: '🧺 Unassigned TBR' },
              { id: 'rehome', label: '📦 Ready to Rehome' }
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => setShelfFilter(f.id)}
                className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                  shelfFilter === f.id
                    ? 'bg-[#1E3A2F] text-[#FFFDF9]'
                    : 'bg-[#FAF6F0] border border-[#E6DCCB] text-[#5C4D43] hover:border-[#C59B27]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={languageFilter}
              onChange={(e) => setLanguageFilter(e.target.value)}
              className="rounded-xl border border-[#E6DCCB] bg-[#FAF6F0] px-3 py-1.5 text-xs font-semibold text-[#2A211C]"
            >
              <option value="all">All Languages</option>
              {langStats.languages.map((item) => (
                <option key={item.language} value={item.language}>
                  {item.flag} {item.language} ({item.totalBooks})
                </option>
              ))}
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-xl border border-[#E6DCCB] bg-[#FAF6F0] px-3 py-1.5 text-xs font-semibold text-[#2A211C]"
            >
              <option value="all">All Statuses</option>
              <option value="completed">Completed</option>
              <option value="reading">Currently Reading</option>
              <option value="planned">Planned TBR</option>
            </select>

            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#6B5B50]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search title, author, tag..."
                className="rounded-xl border border-[#E6DCCB] bg-[#FAF6F0] pl-8 pr-3 py-1.5 text-xs text-[#2A211C] focus:border-[#C59B27] focus:bg-[#FFFDF9] focus:outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Books Grid */}
      {filtered.length === 0 ? (
        <div className="storybook-card rounded-2xl p-10 text-center space-y-2">
          <BookOpen className="mx-auto h-8 w-8 text-[#C59B27]" />
          <h3 className="font-display text-base font-bold text-[#1E3A2F]">
            No books match this filter yet
          </h3>
          <p className="text-xs text-[#6B5B50]">
            Try clearing your search filter or add a new book to your TBR Pool!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((bk) => {
            const assignments = bookAssignmentsMap[bk.id] || [];
            const isDoubleDip = assignments.length >= 2;
            const currentOutcome =
              SHELF_OUTCOME_OPTIONS.find((o) => o.id === (bk.shelfOutcome || 'undecided')) ||
              SHELF_OUTCOME_OPTIONS[0];

            return (
              <div
                key={bk.id}
                className="storybook-card storybook-card-hover relative flex overflow-hidden rounded-2xl"
              >
                <div
                  className="w-3 shrink-0"
                  style={{ backgroundColor: bk.color || '#1E3A2F' }}
                />
                <div className="flex flex-1 flex-col justify-between p-4 space-y-3">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-editorial text-base font-bold text-[#2A211C] leading-snug">
                          {bk.title}
                        </h3>
                        {bk.author && (
                          <p className="text-xs text-[#6B5B50]">by {bk.author}</p>
                        )}
                      </div>

                      {isDoubleDip && (
                        <span className="shrink-0 rounded-full border border-[#C59B27] bg-[#FAF4E4] px-2.5 py-0.5 text-[10px] font-bold text-[#7C5229]">
                          ✨ {assignments.length}× Combo
                        </span>
                      )}
                    </div>

                    {/* Status, Pages, Tag */}
                    <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                      <button
                        onClick={() => toggleBookStatus(bk.id)}
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                          bk.status === 'completed'
                            ? 'bg-[#EDF3F0] text-[#1E3A2F]'
                            : bk.status === 'reading'
                            ? 'bg-[#FAF4E4] text-[#7C5229]'
                            : 'bg-[#F9EFF1] text-[#8B3A4A]'
                        }`}
                      >
                        {bk.status === 'completed' ? (
                          <CheckCircle2 className="h-3 w-3 text-[#2E6F40]" />
                        ) : bk.status === 'reading' ? (
                          <Clock className="h-3 w-3 text-[#C59B27]" />
                        ) : (
                          <Circle className="h-3 w-3" />
                        )}
                        <span>
                          {bk.status === 'completed'
                            ? 'Completed'
                            : bk.status === 'reading'
                            ? 'Reading'
                            : 'Planned TBR'}
                        </span>
                      </button>

                      {/* Shelf Outcome Selector Pill */}
                      <select
                        value={bk.shelfOutcome || 'undecided'}
                        onChange={(e) => onUpdateShelfOutcome(bk.id, e.target.value)}
                        title="Shelf Outcome After Reading"
                        className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold cursor-pointer focus:outline-none ${currentOutcome.style}`}
                      >
                        {SHELF_OUTCOME_OPTIONS.map((opt) => (
                          <option key={opt.id} value={opt.id}>
                            {opt.badge}
                          </option>
                        ))}
                      </select>

                      {bk.pages > 0 && (
                        <span className="rounded-full bg-[#FAF6F0] border border-[#E6DCCB] px-2 py-0.5 text-[11px] text-[#5C4D43]">
                          {bk.pages} pgs
                        </span>
                      )}

                      {bk.tag && (
                        <span className="rounded-full bg-[#FAF6F0] border border-[#E6DCCB] px-2 py-0.5 text-[11px] font-medium text-[#5C4D43]">
                          {bk.tag}
                        </span>
                      )}
                    </div>

                    {/* Star Rating */}
                    <div className="mt-2 flex items-center gap-0.5">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          onClick={() =>
                            setLedger((prev) => ({
                              ...prev,
                              books: {
                                ...prev.books,
                                [bk.id]: { ...bk, rating: star }
                              }
                            }))
                          }
                          className="p-0.5"
                        >
                          <Star
                            className={`h-3.5 w-3.5 ${
                              star <= (bk.rating || 0)
                                ? 'fill-[#C59B27] text-[#C59B27]'
                                : 'text-[#D6CBB8]'
                            }`}
                          />
                        </button>
                      ))}
                    </div>

                    {/* Assigned Quests List */}
                    <div className="mt-3 space-y-1">
                      {assignments.length > 0 ? (
                        assignments.map((a, idx) => (
                          <div
                            key={idx}
                            className="rounded-lg bg-[#FAF6F0] border border-[#E6DCCB] px-2.5 py-1 text-[11px] text-[#2A211C] truncate"
                            title={a.label}
                          >
                            {a.badge}
                          </div>
                        ))
                      ) : (
                        <div className="rounded-lg border border-dashed border-[#E6DCCB] px-2.5 py-1 text-[11px] italic text-[#7A6A5E]">
                          Unassigned — Ready in Shelf Pool
                        </div>
                      )}
                    </div>

                    {bk.notes && (
                      <p className="mt-2 text-[11px] italic text-[#6B5B50] line-clamp-2">
                        &ldquo;{bk.notes}&rdquo;
                      </p>
                    )}
                  </div>

                  {/* Card Actions */}
                  <div className="flex items-center justify-between border-t border-[#E6DCCB] pt-2.5">
                    <button
                      onClick={() => onOpenMatchEverywhere(bk.id)}
                      className="inline-flex items-center gap-1 rounded-lg bg-[#FAF4E4] border border-[#C59B27]/50 px-2.5 py-1 text-[11px] font-bold text-[#7C5229] hover:brightness-95"
                    >
                      <Sparkles className="h-3 w-3" />
                      <span>Match Everywhere</span>
                    </button>

                    <div className="flex items-center gap-2.5">
                      <button
                        onClick={() =>
                          setBookModal({ open: true, book: bk, presetTarget: null })
                        }
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#1E3A2F] hover:underline"
                      >
                        <Edit3 className="h-3.5 w-3.5" />
                        <span>Edit</span>
                      </button>
                      <button
                        onClick={() => handleDeleteBook(bk.id)}
                        className="inline-flex items-center gap-1 text-xs text-[#8B3A4A] hover:underline"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}