import { GraduationCap, Dices, Edit3, CheckCircle2, Clock, X, Plus, Trophy } from 'lucide-react';
import { ROMANCEOPOLY_DEPARTMENTS } from '../../romanceopoly/config/department';

export default function RomanceopolySection({
  editingSpaceDraft,
  editingSpaceIdx,
  handleRollBoardDice,
  isPawnRolling,
  lastBoardRoll,
  ledger,
  romAddonTab,
  romViewMode,
  romanceopolySpaces,
  romanceopolyStats,
  setEditingSpaceDraft,
  setEditingSpaceIdx,
  setLedger,
  setRomAddonTab,
  setRomViewMode,
  setSlotModal,
  showToast,
  toggleBookStatus
}) {
  return (
    <main className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8 space-y-6">
          {/* Campus Degree & Board Control Banner */}
          <section className="storybook-card rounded-2xl p-5 sm:p-6 space-y-5">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-[#8B3A4A]/30 bg-[#F9EFF1] px-3 py-1 text-xs font-semibold text-[#8B3A4A]">
                  <GraduationCap className="h-3.5 w-3.5" />
                  <span>Class of 2027 • Academic Board &amp; Campus Extracurriculars</span>
                </div>
                <h2 className="mt-2 font-display text-2xl font-bold text-[#1E3A2F] sm:text-3xl">
                  Romanceopoly University 2027
                </h2>
                <p className="font-editorial italic text-xs sm:text-sm text-[#6B5B50]">
                  Declare your Major &amp; Minor faculties, roll the campus dice, and earn your scholarly seals.
                </p>
              </div>

              {/* Roll Board Dice & View Switcher */}
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  onClick={handleRollBoardDice}
                  disabled={isPawnRolling}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#8B3A4A] to-[#6B2D3E] px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#FFFDF9] shadow-md transition hover:brightness-110 active:scale-95"
                >
                  <Dices className={`h-4 w-4 text-[#E6B84C] ${isPawnRolling ? 'animate-dice' : ''}`} />
                  <span>
                    {isPawnRolling
                      ? 'Rolling Campus Die...'
                      : lastBoardRoll
                      ? `Rolled ${lastBoardRoll}! Roll Again`
                      : 'Roll the Board Dice'}
                  </span>
                </button>

                <div className="inline-flex rounded-xl border border-[#E6DCCB] bg-[#FAF6F0] p-1">
                  <button
                    onClick={() => setRomViewMode('board')}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                      romViewMode === 'board'
                        ? 'bg-[#1E3A2F] text-[#FFFDF9]'
                        : 'text-[#5C4D43] hover:text-[#2A211C]'
                    }`}
                  >
                    🎲 Board Track
                  </button>
                  <button
                    onClick={() => setRomViewMode('list')}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                      romViewMode === 'list'
                        ? 'bg-[#1E3A2F] text-[#FFFDF9]'
                        : 'text-[#5C4D43] hover:text-[#2A211C]'
                    }`}
                  >
                    📋 Syllabus Checklist
                  </button>
                </div>
              </div>
            </div>

            {/* Major & Minor Selectors + Pawn Customizer */}
            <div className="grid grid-cols-1 gap-4 rounded-xl border border-[#E6DCCB] bg-[#FAF6F0] p-4 md:grid-cols-3">
              {/* Major Selector */}
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#1E3A2F]">
                  Major Department (5 Classes)
                </label>
                <select
                  value={ledger.romanceopoly.major}
                  onChange={(e) => {
                    const nextMajor = e.target.value;
                    setLedger((prev) => ({
                      ...prev,
                      romanceopoly: {
                        ...prev.romanceopoly,
                        major: nextMajor,
                        minor:
                          prev.romanceopoly.minor === nextMajor
                            ? Object.keys(ROMANCEOPOLY_DEPARTMENTS).find((k) => k !== nextMajor)
                            : prev.romanceopoly.minor
                      }
                    }));
                  }}
                  className="mt-1.5 w-full rounded-xl border border-[#E6DCCB] bg-[#FFFDF9] px-3 py-2 text-xs sm:text-sm font-semibold text-[#2A211C] focus:border-[#C59B27] focus:outline-none"
                >
                  {Object.keys(ROMANCEOPOLY_DEPARTMENTS).map((dept) => (
                    <option key={dept} value={dept}>
                      {ROMANCEOPOLY_DEPARTMENTS[dept].icon} {dept}
                    </option>
                  ))}
                </select>
                <p className="mt-1 text-[11px] text-[#6B5B50]">
                  {ROMANCEOPOLY_DEPARTMENTS[ledger.romanceopoly.major]?.tagline}
                </p>
              </div>

              {/* Minor Selector */}
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#8B3A4A]">
                  Minor Department (5 Classes)
                </label>
                <select
                  value={ledger.romanceopoly.minor}
                  onChange={(e) =>
                    setLedger((prev) => ({
                      ...prev,
                      romanceopoly: { ...prev.romanceopoly, minor: e.target.value }
                    }))
                  }
                  className="mt-1.5 w-full rounded-xl border border-[#E6DCCB] bg-[#FFFDF9] px-3 py-2 text-xs sm:text-sm font-semibold text-[#2A211C] focus:border-[#C59B27] focus:outline-none"
                >
                  {Object.keys(ROMANCEOPOLY_DEPARTMENTS)
                    .filter((d) => d !== ledger.romanceopoly.major)
                    .map((dept) => (
                      <option key={dept} value={dept}>
                        {ROMANCEOPOLY_DEPARTMENTS[dept].icon} {dept}
                      </option>
                    ))}
                </select>
                <p className="mt-1 text-[11px] text-[#6B5B50]">
                  {ROMANCEOPOLY_DEPARTMENTS[ledger.romanceopoly.minor]?.tagline}
                </p>
              </div>

              {/* Active Pawn Location Card */}
              <div className="flex flex-col justify-between rounded-xl border border-[#C59B27]/40 bg-[#FFFDF9] p-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#7C5229]">
                    Current Pawn Space (#{ledger.romanceopoly.pawnPosition + 1}/20)
                  </span>
                  <div className="flex items-center gap-1">
                    {['🎓', '🦉', '🌹', '🕯️', '🏰'].map((emoji) => (
                      <button
                        key={emoji}
                        onClick={() =>
                          setLedger((prev) => ({
                            ...prev,
                            romanceopoly: { ...prev.romanceopoly, pawnEmoji: emoji }
                          }))
                        }
                        className={`rounded-md px-1.5 py-0.5 text-xs ${
                          ledger.romanceopoly.pawnEmoji === emoji
                            ? 'bg-[#1E3A2F] text-white'
                            : 'hover:bg-[#FAF6F0]'
                        }`}
                        title="Choose Board Pawn"
                      >
                        {emoji}
                      </button>
                    ))}
                  </div>
                </div>
                {(() => {
                  const landed = romanceopolySpaces[ledger.romanceopoly.pawnPosition];
                  if (!landed) return null;
                  return (
                    <div className="mt-1.5">
                      <div className="text-xs font-bold text-[#1E3A2F]">
                        {ledger.romanceopoly.pawnEmoji} {landed.landmark}{' '}
                        <span className="font-normal text-[#6B5B50]">({landed.code})</span>
                      </div>
                      <p className="line-clamp-1 text-[11px] text-[#5C4D43]">{landed.prompt}</p>
                    </div>
                  );
                })()}
              </div>
            </div>
          </section>

          {/* BOARD VIEW OR CHECKLIST VIEW */}
          {romViewMode === 'board' ? (
            <section className="storybook-card rounded-2xl p-4 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-base sm:text-lg font-bold text-[#1E3A2F]">
                  Campus Board Track (Click any space to move pawn, edit prompt, or assign a book)
                </h3>
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
                  <span className="rounded-md bg-[#F9EFF1] px-2 py-0.5 text-[#8B3A4A]">
                    1–5 Core
                  </span>
                  <span className="rounded-md bg-[#EDF3F0] px-2 py-0.5 text-[#1E3A2F]">
                    6–10 Major ({ledger.romanceopoly.major})
                  </span>
                  <span className="rounded-md bg-[#FAF4E4] px-2 py-0.5 text-[#7C5229]">
                    11–15 Minor ({ledger.romanceopoly.minor})
                  </span>
                  <span className="rounded-md bg-[#EEF1F6] px-2 py-0.5 text-[#2B3A55]">
                    16–20 Electives
                  </span>
                </div>
              </div>

              {/* 20-Space Interactive Tabletop Grid */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5">
                {romanceopolySpaces.map((sp) => {
                  const isPawnHere = ledger.romanceopoly.pawnPosition === sp.index;
                  const assignedBook = sp.bookId ? ledger.books[sp.bookId] : null;
                  const isCompleted = assignedBook?.status === 'completed';

                  return (
                    <div
                      key={sp.id}
                      onClick={() =>
                        setLedger((prev) => ({
                          ...prev,
                          romanceopoly: { ...prev.romanceopoly, pawnPosition: sp.index }
                        }))
                      }
                      className={`group relative flex flex-col justify-between rounded-xl border-2 bg-[#FFFDF9] p-3 transition-all cursor-pointer ${
                        isPawnHere
                          ? 'border-[#C59B27] shadow-lg ring-2 ring-[#C59B27]/35 scale-[1.01]'
                          : isCompleted
                          ? 'border-[#2E6F40]/50 bg-[#F7FBF8]'
                          : 'border-[#E6DCCB] hover:border-[#C59B27]/70'
                      }`}
                    >
                      {/* Top Color Property Header (Monopoly-style strip) */}
                      <div>
                        <div
                          className="flex items-center justify-between rounded-lg px-2.5 py-1.5 text-white"
                          style={{ backgroundColor: sp.accent }}
                        >
                          <span className="text-[10px] font-bold uppercase tracking-wider">
                            #{sp.index + 1} • {sp.code}
                          </span>
                          <span className="text-xs">{sp.icon}</span>
                        </div>

                        {/* Pawn Badge if landed here */}
                        {isPawnHere && (
                          <div className="mt-2 inline-flex items-center gap-1 rounded-full bg-[#C59B27] px-2.5 py-0.5 text-[11px] font-bold text-[#2A211C] shadow-sm">
                            <span>{ledger.romanceopoly.pawnEmoji}</span>
                            <span>You Are Here</span>
                          </div>
                        )}

                        <div className="mt-2 font-display text-xs font-bold text-[#1E3A2F]">
                          {sp.landmark}
                        </div>

                        {/* Editable Prompt Text */}
                        {editingSpaceIdx === sp.index ? (
                          <div
                            className="mt-1.5 space-y-1.5"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <textarea
                              rows={3}
                              value={editingSpaceDraft}
                              onChange={(e) => setEditingSpaceDraft(e.target.value)}
                              className="w-full rounded-lg border border-[#C59B27] bg-[#FAF6F0] p-1.5 text-xs text-[#2A211C] focus:outline-none"
                            />
                            <div className="flex justify-end gap-1">
                              <button
                                onClick={() => setEditingSpaceIdx(null)}
                                className="rounded px-2 py-0.5 text-[11px] text-[#6B5B50]"
                              >
                                Cancel
                              </button>
                              <button
                                onClick={() => {
                                  setLedger((prev) => ({
                                    ...prev,
                                    romanceopoly: {
                                      ...prev.romanceopoly,
                                      spaceData: {
                                        ...prev.romanceopoly.spaceData,
                                        [sp.index]: {
                                          ...(prev.romanceopoly.spaceData[sp.index] || {}),
                                          customPrompt: editingSpaceDraft.trim() || sp.defaultPrompt
                                        }
                                      }
                                    }
                                  }));
                                  setEditingSpaceIdx(null);
                                  showToast('Updated 2027 board prompt!', 'emerald');
                                }}
                                className="rounded bg-[#1E3A2F] px-2 py-0.5 text-[11px] font-semibold text-white"
                              >
                                Save
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div className="mt-1 flex items-start justify-between gap-1">
                            <p className="text-xs leading-snug text-[#4A3E36]">{sp.prompt}</p>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setEditingSpaceIdx(sp.index);
                                setEditingSpaceDraft(sp.prompt);
                              }}
                              title="Edit Prompt Text"
                              className="opacity-0 group-hover:opacity-100 rounded p-1 text-[#6B5B50] hover:bg-[#FAF6F0] hover:text-[#1E3A2F] transition"
                            >
                              <Edit3 className="h-3 w-3" />
                            </button>
                          </div>
                        )}
                      </div>

                      {/* Assigned Book Footer */}
                      <div className="mt-3 pt-2 border-t border-[#E6DCCB]/80" onClick={(e) => e.stopPropagation()}>
                        {assignedBook ? (
                          <div className="flex items-center justify-between gap-1.5 rounded-lg bg-[#FAF6F0] px-2 py-1.5 border border-[#E6DCCB]">
                            <button
                              onClick={() => toggleBookStatus(assignedBook.id)}
                              className="flex items-center gap-1.5 text-left text-xs font-semibold text-[#1E3A2F] truncate"
                              title="Click to toggle status"
                            >
                              {assignedBook.status === 'completed' ? (
                                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#2E6F40]" />
                              ) : (
                                <Clock className="h-3.5 w-3.5 shrink-0 text-[#C59B27]" />
                              )}
                              <span className="truncate">{assignedBook.title}</span>
                            </button>
                            <button
                              onClick={() => {
                                setLedger((prev) => ({
                                  ...prev,
                                  romanceopoly: {
                                    ...prev.romanceopoly,
                                    spaceData: {
                                      ...prev.romanceopoly.spaceData,
                                      [sp.index]: {
                                        ...(prev.romanceopoly.spaceData[sp.index] || {}),
                                        bookId: null
                                      }
                                    }
                                  }
                                }));
                              }}
                              className="text-[#6B5B50] hover:text-[#8B3A4A]"
                              title="Remove from space"
                            >
                              <X className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() =>
                              setSlotModal({
                                open: true,
                                mode: 'assign-rom',
                                source: {
                                  type: 'board',
                                  spaceIndex: sp.index,
                                  prompt: `${sp.landmark} (${sp.code}): ${sp.prompt}`
                                }
                              })
                            }
                            className="flex w-full items-center justify-center gap-1 rounded-lg border border-dashed border-[#C59B27]/70 py-1.5 text-[11px] font-semibold text-[#1E3A2F] hover:bg-[#FAF6F0]"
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
          ) : (
            /* SYLLABUS CHECKLIST VIEW */
            <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {['Core Curriculum', 'Major Classes', 'Minor Classes', 'Electives'].map((cat) => {
                const catSpaces = romanceopolySpaces.filter((s) => s.category === cat);
                return (
                  <div key={cat} className="storybook-card rounded-2xl p-5 space-y-3">
                    <div className="flex items-center justify-between border-b border-[#E6DCCB] pb-2.5">
                      <h3 className="font-display text-base font-bold text-[#1E3A2F]">{cat}</h3>
                      <span className="rounded-full bg-[#FAF6F0] px-2.5 py-0.5 text-xs font-semibold text-[#8B3A4A]">
                        {
                          catSpaces.filter(
                            (s) => s.bookId && ledger.books[s.bookId]?.status === 'completed'
                          ).length
                        }{' '}
                        / {catSpaces.length}
                      </span>
                    </div>
                    <div className="space-y-2.5">
                      {catSpaces.map((sp) => {
                        const assignedBook = sp.bookId ? ledger.books[sp.bookId] : null;
                        return (
                          <div
                            key={sp.id}
                            className="flex flex-col gap-2 rounded-xl border border-[#E6DCCB] bg-[#FAF6F0]/60 p-3 sm:flex-row sm:items-center sm:justify-between"
                          >
                            <div className="space-y-0.5">
                              <div className="flex items-center gap-1.5">
                                <span
                                  className="rounded px-1.5 py-0.5 text-[10px] font-bold text-white"
                                  style={{ backgroundColor: sp.accent }}
                                >
                                  {sp.code}
                                </span>
                                <span className="font-display text-xs font-bold text-[#1E3A2F]">
                                  {sp.landmark}
                                </span>
                              </div>
                              <p className="text-xs text-[#4A3E36]">{sp.prompt}</p>
                            </div>
                            <div className="shrink-0">
                              {assignedBook ? (
                                <div className="flex items-center gap-1.5 rounded-lg border border-[#E6DCCB] bg-[#FFFDF9] px-2.5 py-1.5">
                                  <button
                                    onClick={() => toggleBookStatus(assignedBook.id)}
                                    className="flex items-center gap-1.5 text-xs font-semibold text-[#1E3A2F]"
                                  >
                                    {assignedBook.status === 'completed' ? (
                                      <CheckCircle2 className="h-3.5 w-3.5 text-[#2E6F40]" />
                                    ) : (
                                      <Clock className="h-3.5 w-3.5 text-[#C59B27]" />
                                    )}
                                    <span className="max-w-[140px] truncate">{assignedBook.title}</span>
                                  </button>
                                  <button
                                    onClick={() =>
                                      setLedger((prev) => ({
                                        ...prev,
                                        romanceopoly: {
                                          ...prev.romanceopoly,
                                          spaceData: {
                                            ...prev.romanceopoly.spaceData,
                                            [sp.index]: {
                                              ...(prev.romanceopoly.spaceData[sp.index] || {}),
                                              bookId: null
                                            }
                                          }
                                        }
                                      }))
                                    }
                                    className="text-[#6B5B50] hover:text-[#8B3A4A]"
                                  >
                                    <X className="h-3.5 w-3.5" />
                                  </button>
                                </div>
                              ) : (
                                <button
                                  onClick={() =>
                                    setSlotModal({
                                      open: true,
                                      mode: 'assign-rom',
                                      source: {
                                        type: 'board',
                                        spaceIndex: sp.index,
                                        prompt: `${sp.landmark}: ${sp.prompt}`
                                      }
                                    })
                                  }
                                  className="inline-flex items-center gap-1 rounded-lg border border-dashed border-[#C59B27] bg-[#FFFDF9] px-2.5 py-1.5 text-xs font-semibold text-[#1E3A2F] hover:bg-[#FAF6F0]"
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
                  </div>
                );
              })}
            </section>
          )}

          {/* LIVE ACHIEVEMENT & WAX SEAL SHELF */}
          <section className="storybook-card rounded-2xl p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Trophy className="h-5 w-5 text-[#C59B27]" />
                <h3 className="font-display text-lg font-bold text-[#1E3A2F]">
                  Honors, Degrees &amp; Campus Seals
                </h3>
              </div>
              <span className="text-xs font-semibold text-[#8B3A4A]">
                {romanceopolyStats.achievements.filter((a) => a.unlocked).length} /{' '}
                {romanceopolyStats.achievements.length} Unlocked
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {romanceopolyStats.achievements.map((ach) => (
                <div
                  key={ach.id}
                  className={`flex items-start gap-3 rounded-xl border p-3.5 transition-all ${
                    ach.unlocked
                      ? 'border-[#C59B27] bg-gradient-to-br from-[#FFFDF9] to-[#FAF1D6] shadow-sm'
                      : 'border-[#E6DCCB] bg-[#FAF6F0]/60 opacity-75'
                  }`}
                >
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-lg shadow-inner ${
                      ach.unlocked
                        ? 'bg-[#1E3A2F] text-[#E6B84C] ring-2 ring-[#C59B27]'
                        : 'bg-[#E6DCCB] text-[#6B5B50] grayscale'
                    }`}
                  >
                    {ach.icon}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-display text-xs font-bold text-[#1E3A2F] truncate">
                        {ach.title}
                      </h4>
                      <span
                        className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                          ach.unlocked
                            ? 'bg-[#2E6F40] text-white'
                            : 'bg-[#E6DCCB] text-[#5C4D43]'
                        }`}
                      >
                        {ach.unlocked ? 'Unlocked!' : ach.progress}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[11px] leading-snug text-[#5C4D43]">{ach.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* OVERACHIEVER ADD-ONS: CLUBS, SEASONAL EVENTS & MONTHLY STUDY */}
          <section className="storybook-card rounded-2xl p-5 sm:p-6 space-y-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-[#E6DCCB] pb-4">
              <div>
                <h3 className="font-display text-lg font-bold text-[#1E3A2F]">
                  Overachiever Extracurriculars
                </h3>
                <p className="text-xs text-[#6B5B50]">
                  Join Campus Clubs, compete in Seasonal Sports Leagues, and log Monthly Study Sessions.
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {[
                  { id: 'clubs', label: '🏛️ Campus Clubs (4)' },
                  { id: 'events', label: '🏅 Seasonal Events (4)' },
                  { id: 'monthly', label: '📅 Monthly Study (Jan–Dec 2027)' }
                ].map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setRomAddonTab(t.id)}
                    className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                      romAddonTab === t.id
                        ? 'bg-[#8B3A4A] text-[#FFFDF9]'
                        : 'bg-[#FAF6F0] border border-[#E6DCCB] text-[#5C4D43] hover:border-[#8B3A4A]'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            {romAddonTab === 'clubs' && (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {ledger.romanceopoly.clubs.map((club) => {
                  const doneCount = club.prompts.filter(
                    (p) => p.bookId && ledger.books[p.bookId]?.status === 'completed'
                  ).length;
                  return (
                    <div
                      key={club.id}
                      className="rounded-xl border border-[#E6DCCB] bg-[#FAF6F0]/70 p-4 space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-xl">{club.icon}</span>
                          <div>
                            <h4 className="font-display text-sm font-bold text-[#1E3A2F]">
                              {club.name}
                            </h4>
                            <p className="text-[11px] text-[#6B5B50]">{club.description}</p>
                          </div>
                        </div>
                        <span className="rounded-full bg-[#FFFDF9] border border-[#E6DCCB] px-2.5 py-0.5 text-xs font-bold text-[#8B3A4A]">
                          {doneCount}/4
                        </span>
                      </div>
                      <div className="space-y-2">
                        {club.prompts.map((p) => {
                          const assigned = p.bookId ? ledger.books[p.bookId] : null;
                          return (
                            <div
                              key={p.id}
                              className="flex items-center justify-between gap-2 rounded-lg border border-[#E6DCCB] bg-[#FFFDF9] px-3 py-2 text-xs"
                            >
                              <span className="text-[#2A211C]">{p.text}</span>
                              {assigned ? (
                                <div className="flex items-center gap-1 shrink-0">
                                  <button
                                    onClick={() => toggleBookStatus(assigned.id)}
                                    className="flex items-center gap-1 font-semibold text-[#1E3A2F]"
                                  >
                                    {assigned.status === 'completed' ? (
                                      <CheckCircle2 className="h-3.5 w-3.5 text-[#2E6F40]" />
                                    ) : (
                                      <Clock className="h-3.5 w-3.5 text-[#C59B27]" />
                                    )}
                                    <span className="max-w-[110px] truncate">{assigned.title}</span>
                                  </button>
                                  <button
                                    onClick={() =>
                                      setLedger((prev) => ({
                                        ...prev,
                                        romanceopoly: {
                                          ...prev.romanceopoly,
                                          clubs: prev.romanceopoly.clubs.map((c) =>
                                            c.id === club.id
                                              ? {
                                                  ...c,
                                                  prompts: c.prompts.map((pr) =>
                                                    pr.id === p.id ? { ...pr, bookId: null } : pr
                                                  )
                                                }
                                              : c
                                          )
                                        }
                                      }))
                                    }
                                    className="text-[#6B5B50] hover:text-[#8B3A4A]"
                                  >
                                    <X className="h-3.5 w-3.5" />
                                  </button>
                                </div>
                              ) : (
                                <button
                                  onClick={() =>
                                    setSlotModal({
                                      open: true,
                                      mode: 'assign-rom',
                                      source: {
                                        type: 'club',
                                        groupId: club.id,
                                        promptId: p.id,
                                        prompt: `${club.name}: ${p.text}`
                                      }
                                    })
                                  }
                                  className="shrink-0 rounded-md border border-dashed border-[#C59B27] px-2 py-1 text-[11px] font-semibold text-[#1E3A2F] hover:bg-[#FAF6F0]"
                                >
                                  + Book
                                </button>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {romAddonTab === 'events' && (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {ledger.romanceopoly.events.map((evt) => {
                  const doneCount = evt.prompts.filter(
                    (p) => p.bookId && ledger.books[p.bookId]?.status === 'completed'
                  ).length;
                  return (
                    <div
                      key={evt.id}
                      className="rounded-xl border border-[#E6DCCB] bg-[#FAF6F0]/70 p-4 space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-xl">{evt.icon}</span>
                          <div>
                            <h4 className="font-display text-sm font-bold text-[#1E3A2F]">
                              {evt.name}
                            </h4>
                            <p className="text-[11px] text-[#6B5B50]">{evt.season}</p>
                          </div>
                        </div>
                        <span className="rounded-full bg-[#FFFDF9] border border-[#E6DCCB] px-2.5 py-0.5 text-xs font-bold text-[#1E3A2F]">
                          {doneCount}/4
                        </span>
                      </div>
                      <div className="space-y-2">
                        {evt.prompts.map((p) => {
                          const assigned = p.bookId ? ledger.books[p.bookId] : null;
                          return (
                            <div
                              key={p.id}
                              className="flex items-center justify-between gap-2 rounded-lg border border-[#E6DCCB] bg-[#FFFDF9] px-3 py-2 text-xs"
                            >
                              <span className="text-[#2A211C]">{p.text}</span>
                              {assigned ? (
                                <div className="flex items-center gap-1 shrink-0">
                                  <button
                                    onClick={() => toggleBookStatus(assigned.id)}
                                    className="flex items-center gap-1 font-semibold text-[#1E3A2F]"
                                  >
                                    {assigned.status === 'completed' ? (
                                      <CheckCircle2 className="h-3.5 w-3.5 text-[#2E6F40]" />
                                    ) : (
                                      <Clock className="h-3.5 w-3.5 text-[#C59B27]" />
                                    )}
                                    <span className="max-w-[110px] truncate">{assigned.title}</span>
                                  </button>
                                  <button
                                    onClick={() =>
                                      setLedger((prev) => ({
                                        ...prev,
                                        romanceopoly: {
                                          ...prev.romanceopoly,
                                          events: prev.romanceopoly.events.map((e) =>
                                            e.id === evt.id
                                              ? {
                                                  ...e,
                                                  prompts: e.prompts.map((pr) =>
                                                    pr.id === p.id ? { ...pr, bookId: null } : pr
                                                  )
                                                }
                                              : e
                                          )
                                        }
                                      }))
                                    }
                                    className="text-[#6B5B50] hover:text-[#8B3A4A]"
                                  >
                                    <X className="h-3.5 w-3.5" />
                                  </button>
                                </div>
                              ) : (
                                <button
                                  onClick={() =>
                                    setSlotModal({
                                      open: true,
                                      mode: 'assign-rom',
                                      source: {
                                        type: 'event',
                                        groupId: evt.id,
                                        promptId: p.id,
                                        prompt: `${evt.name}: ${p.text}`
                                      }
                                    })
                                  }
                                  className="shrink-0 rounded-md border border-dashed border-[#C59B27] px-2 py-1 text-[11px] font-semibold text-[#1E3A2F] hover:bg-[#FAF6F0]"
                                >
                                  + Book
                                </button>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {romAddonTab === 'monthly' && (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                {ledger.romanceopoly.monthlyStudy.map((m) => {
                  const assigned = m.bookId ? ledger.books[m.bookId] : null;
                  return (
                    <div
                      key={m.id}
                      className="rounded-xl border border-[#E6DCCB] bg-[#FAF6F0]/70 p-3 flex flex-col justify-between space-y-2"
                    >
                      <div className="font-display text-xs font-bold text-[#1E3A2F]">{m.month}</div>
                      {assigned ? (
                        <div className="space-y-1">
                          <div className="flex items-center gap-1 text-xs font-semibold text-[#2E6F40]">
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                            <span className="truncate">{assigned.title}</span>
                          </div>
                          <button
                            onClick={() =>
                              setLedger((prev) => ({
                                ...prev,
                                romanceopoly: {
                                  ...prev.romanceopoly,
                                  monthlyStudy: prev.romanceopoly.monthlyStudy.map((item) =>
                                    item.id === m.id ? { ...item, bookId: null } : item
                                  )
                                }
                              }))
                            }
                            className="text-[10px] text-[#8B3A4A] hover:underline"
                          >
                            Clear
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() =>
                            setSlotModal({
                              open: true,
                              mode: 'assign-rom',
                              source: {
                                type: 'monthly',
                                promptId: m.id,
                                prompt: `${m.month} 2027 Study Session`
                              }
                            })
                          }
                          className="rounded-lg border border-dashed border-[#C59B27] bg-[#FFFDF9] py-1.5 text-[11px] font-semibold text-[#1E3A2F] hover:bg-[#FAF6F0]"
                        >
                          + Log Read
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        </main>
  );
}
