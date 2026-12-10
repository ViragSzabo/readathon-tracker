import { useState } from 'react';
import {
  Castle,
  Check,
  Edit3,
  Info,
  X,
  Plus,
  GripVertical,
  Scroll,
  Award,
  Sparkles,
  ChevronDown,
  ChevronRight,
  CheckCircle2,
  Clock,
  BookOpen,
  ExternalLink,
  Square,
  CheckSquare
} from 'lucide-react';
import OyayQuestCard from '../cards/OyayQuestCard';

function formatBonusReward(points = 0, tokens = 0) {
  const parts = [];
  if (points > 0) parts.push(`+${points} ${points === 1 ? 'pt' : 'pts'}`);
  if (tokens > 0) parts.push(`+${tokens} ${tokens === 1 ? 'token' : 'tokens'}`);
  return parts.length > 0 ? parts.join(' · ') : 'Side Story';
}

function formatQuestPrompt(quest) {
  return quest.title ? `${quest.title}: ${quest.prompt}` : quest.prompt;
}

export default function OyaySection({
  activeRoleTooltip,
  activeVolumeId,
  chapterFilter,
  dragOverQuestId,
  dragSource,
  editingGoal,
  editingTravelerName,
  expandedBonusChapters,
  ledger,
  moveOrSwapOyayBooks,
  oyayStats,
  setActiveRoleTooltip,
  setActiveVolumeId,
  setChapterFilter,
  setCustomQuestModal,
  setDiceModal,
  setDragOverQuestId,
  setDragSource,
  setEditingGoal,
  setEditingTravelerName,
  setExpandedBonusChapters,
  setLedger,
  setNewChapterModal,
  setOyayQuestBook,
  setSlotModal,
  showToast,
  toggleBookStatus,
  updateOyayQuestMeta
}) {
  const [expandedLore, setExpandedLore] = useState({});

  const toggleLore = (key) => {
    setExpandedLore((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const currentVol = ledger.oyay.volumes.find((v) => v.id === activeVolumeId);
  const visibleChapters = currentVol
    ? chapterFilter === 'all'
      ? currentVol.chapters
      : currentVol.chapters.filter((c) => c.id === chapterFilter)
    : [];

  const isBonusQuestCompleted = (bq) => {
    if (bq.isActivity) return Boolean(bq.completed);
    return Boolean(bq.bookId && ledger.books[bq.bookId]?.status === 'completed');
  };

  const toggleActivityQuest = (volumeId, chapterId, quest) => {
    const nextCompleted = !quest.completed;
    updateOyayQuestMeta(volumeId, chapterId, 'bonus', quest.id, {
      completed: nextCompleted
    });
    if (showToast) {
      showToast(
        nextCompleted
          ? `Completed Side Story: ${quest.label}`
          : `Marked "${quest.label}" incomplete.`,
        'gold'
      );
    }
  };

  const activeRoleObj = activeRoleTooltip
    ? ledger.oyay.roles.find((r) => r.id === activeRoleTooltip)
    : null;

  return (
    <main className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8 space-y-6">
      {/* Traveler Profile Banner */}
      <section className="storybook-card relative overflow-hidden rounded-2xl p-5 sm:p-6">
        <div className="absolute right-0 top-0 h-32 w-32 -translate-y-8 translate-x-8 rounded-full bg-[#C59B27]/10 blur-2xl pointer-events-none" />
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          {/* Left: Traveler Identity & Roles */}
          <div className="space-y-3.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C59B27]/40 bg-[#FAF6F0] px-3 py-1 text-xs font-semibold text-[#8B3A4A]">
              <Castle className="h-3.5 w-3.5" />
              <span>A storybook-inspired readathon adventure. Every story begins with a single page.</span>
            </div>

            {/* Editable Traveler Name + Year Goal */}
            <div className="flex flex-wrap items-center gap-3">
              {editingTravelerName ? (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setEditingTravelerName(false);
                  }}
                  className="flex items-center gap-2"
                >
                  <input
                    autoFocus
                    value={ledger.oyay.travelerName}
                    onChange={(e) =>
                      setLedger((prev) => ({
                        ...prev,
                        oyay: { ...prev.oyay, travelerName: e.target.value }
                      }))
                    }
                    className="rounded-lg border border-[#C59B27] bg-[#FAF6F0] px-3 py-1 font-display text-xl font-bold text-[#1E3A2F] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="rounded-lg bg-[#1E3A2F] p-1.5 text-[#FFFDF9]"
                  >
                    <Check className="h-4 w-4" />
                  </button>
                </form>
              ) : (
                <div className="flex items-center gap-2">
                  <h2 className="font-display text-2xl font-bold text-[#1E3A2F] sm:text-3xl">
                    {ledger.oyay.travelerName}&apos;s Chronicle
                  </h2>
                  <button
                    onClick={() => setEditingTravelerName(true)}
                    title="Edit Traveler Name"
                    className="rounded-lg p-1.5 text-[#6B5B50] hover:bg-[#FAF6F0] hover:text-[#1E3A2F]"
                  >
                    <Edit3 className="h-4 w-4" />
                  </button>
                </div>
              )}

              {/* Year Book Goal Pill */}
              <div className="flex items-center gap-2 rounded-xl border border-[#E6DCCB] bg-[#FAF6F0] px-3 py-1.5 text-xs">
                <span className="font-semibold text-[#5C4D43]">Year Goal:</span>
                {editingGoal ? (
                  <input
                    type="number"
                    min={1}
                    max={500}
                    autoFocus
                    value={ledger.oyay.yearBookGoal}
                    onBlur={() => setEditingGoal(false)}
                    onChange={(e) =>
                      setLedger((prev) => ({
                        ...prev,
                        oyay: {
                          ...prev.oyay,
                          yearBookGoal: Math.max(1, parseInt(e.target.value || '1', 10))
                        }
                      }))
                    }
                    className="w-16 rounded border border-[#C59B27] bg-[#FFFDF9] px-1.5 py-0.5 font-bold text-[#1E3A2F]"
                  />
                ) : (
                  <button
                    onClick={() => setEditingGoal(true)}
                    className="font-bold text-[#1E3A2F] underline decoration-[#C59B27] decoration-dotted underline-offset-2"
                  >
                    {oyayStats.booksLogged} / {ledger.oyay.yearBookGoal} Books
                  </button>
                )}
                <div className="h-2 w-20 overflow-hidden rounded-full bg-[#E6DCCB]">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#1E3A2F] to-[#C59B27] transition-all duration-500"
                    style={{
                      width: `${Math.min(
                        100,
                        Math.round((oyayStats.booksLogged / Math.max(1, ledger.oyay.yearBookGoal)) * 100)
                      )}%`
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Interactive Traveler Role Seals */}
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                {ledger.oyay.roles.map((role) => {
                  const isTooltipOpen = activeRoleTooltip === role.id;
                  return (
                    <div key={role.id} className="relative">
                      <div
                        className={`flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all ${
                          role.active
                            ? 'border-[#C59B27] bg-[#1E3A2F] text-[#FFFDF9] shadow-sm'
                            : 'border-[#E6DCCB] bg-[#FAF6F0] text-[#7A6A5E] opacity-75'
                        }`}
                      >
                        <button
                          onClick={() => {
                            setLedger((prev) => ({
                              ...prev,
                              oyay: {
                                ...prev.oyay,
                                roles: prev.oyay.roles.map((r) =>
                                  r.id === role.id ? { ...r, active: !r.active } : r
                                )
                              }
                            }));
                          }}
                          className="flex items-center gap-1.5"
                          title="Click to toggle role active status"
                        >
                          <span>{role.icon}</span>
                          <span>{role.name}</span>
                        </button>
                        <button
                          onClick={() => setActiveRoleTooltip(isTooltipOpen ? null : role.id)}
                          title="View Role Lore"
                          className={`rounded-full p-0.5 ${
                            role.active ? 'text-[#E6B84C] hover:bg-white/10' : 'text-[#7A6A5E]'
                          }`}
                        >
                          <Info className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Lore Box if a role tooltip is clicked */}
              {activeRoleObj && (
                <div className="flex items-start justify-between gap-3 rounded-xl border border-[#C59B27]/40 bg-[#FAF6F0] p-3 text-xs text-[#2A211C]">
                  <p className="font-editorial italic leading-relaxed">
                    <strong className="not-italic font-semibold text-[#1E3A2F]">
                      {activeRoleObj.icon} {activeRoleObj.name}:
                    </strong>{' '}
                    {activeRoleObj.lore}
                  </p>
                  <button
                    onClick={() => setActiveRoleTooltip(null)}
                    className="text-[#6B5B50] hover:text-[#2A211C]"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Right: 4 Live Scoreboard Cards */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:w-[460px] shrink-0">
            <div className="rounded-xl border border-[#C59B27]/50 bg-gradient-to-b from-[#FFFDF9] to-[#FAF4E4] p-3.5 text-center shadow-sm">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#7C5229]">
                Total Points
              </div>
              <div className="mt-1 font-display text-2xl font-bold text-[#1E3A2F]">
                {oyayStats.totalPoints}
              </div>
              <div className="mt-0.5 text-[11px] text-[#6B5B50]">Core &amp; Bonus</div>
            </div>

            <div className="rounded-xl border border-[#8B3A4A]/30 bg-gradient-to-b from-[#FFFDF9] to-[#F9EFF1] p-3.5 text-center shadow-sm">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#8B3A4A]">
                Tokens
              </div>
              <div className="mt-1 font-display text-2xl font-bold text-[#8B3A4A]">
                {oyayStats.totalTokens}
              </div>
              <div className="mt-0.5 text-[11px] text-[#6B5B50]">Companion Guild</div>
            </div>

            <div className="rounded-xl border border-[#1E3A2F]/25 bg-gradient-to-b from-[#FFFDF9] to-[#EDF3F0] p-3.5 text-center shadow-sm">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#1E3A2F]">
                Main Quests
              </div>
              <div className="mt-1 font-display text-2xl font-bold text-[#1E3A2F]">
                {oyayStats.mainCompleted}
                <span className="text-sm font-normal text-[#6B5B50]">/{oyayStats.mainTotal}</span>
              </div>
              <div className="mt-0.5 text-[11px] text-[#6B5B50]">
                +{oyayStats.bonusCompleted} Side Quests
              </div>
            </div>

            <div className="rounded-xl border border-[#E6DCCB] bg-[#FAF6F0] p-3.5 text-center shadow-sm">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#5C4D43]">
                Books Logged
              </div>
              <div className="mt-1 font-display text-2xl font-bold text-[#2A211C]">
                {oyayStats.booksLogged}
              </div>
              <div className="mt-0.5 text-[11px] text-[#6B5B50]">In Realm</div>
            </div>
          </div>
        </div>
      </section>

      {/* Volume Switcher & Chapter Filter Bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        {/* Volume Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          {ledger.oyay.volumes.map((vol) => {
            const isSelected = vol.id === activeVolumeId;
            return (
              <button
                key={vol.id}
                onClick={() => {
                  setActiveVolumeId(vol.id);
                  setChapterFilter('all');
                }}
                className={`rounded-xl px-4 py-2.5 text-left transition-all ${
                  isSelected
                    ? 'bg-[#1E3A2F] text-[#FFFDF9] shadow-md ring-1 ring-[#C59B27]'
                    : 'storybook-card text-[#2A211C] hover:border-[#C59B27]'
                }`}
              >
                <div className="font-display text-xs sm:text-sm font-bold">{vol.title}</div>
                <div className={`text-[11px] ${isSelected ? 'text-[#E6B84C]' : 'text-[#6B5B50]'}`}>
                  {vol.subtitle}
                </div>
              </button>
            );
          })}

          {activeVolumeId === 'vol-2' && (
            <button
              onClick={() => setNewChapterModal(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-dashed border-[#C59B27] bg-[#FFFDF9] px-3.5 py-2.5 text-xs font-semibold text-[#1E3A2F] hover:bg-[#FAF6F0]"
            >
              <Plus className="h-4 w-4 text-[#C59B27]" />
              <span>Add Chapter to Vol. 2</span>
            </button>
          )}
        </div>

        {/* Chapter Filter Pills */}
        {currentVol && (
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              onClick={() => setChapterFilter('all')}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                chapterFilter === 'all'
                  ? 'bg-[#8B3A4A] text-[#FFFDF9]'
                  : 'bg-[#FFFDF9] border border-[#E6DCCB] text-[#5C4D43] hover:border-[#8B3A4A]'
              }`}
            >
              All Chapters
            </button>
            {currentVol.chapters.map((ch) => (
              <button
                key={ch.id}
                onClick={() => setChapterFilter(ch.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  chapterFilter === ch.id
                    ? 'bg-[#8B3A4A] text-[#FFFDF9]'
                    : 'bg-[#FFFDF9] border border-[#E6DCCB] text-[#5C4D43] hover:border-[#8B3A4A]'
                }`}
              >
                {ch.icon} Ch. {ch.number}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Collapsible Volume Prologue / Story Drawer */}
      {currentVol?.prologue && (
        <section className="storybook-card overflow-hidden rounded-2xl border border-[#C59B27]/40">
          <button
            onClick={() => toggleLore(`vol-${currentVol.id}`)}
            className="flex w-full items-center justify-between px-5 py-3.5 text-left transition hover:bg-[#FAF6F0]"
          >
            <div className="flex items-center gap-2.5">
              <BookOpen className="h-4 w-4 text-[#C59B27]" />
              <span className="font-display text-sm font-bold text-[#1E3A2F]">
                {currentVol.prologueTitle || `${currentVol.title} — Prologue`}
              </span>
            </div>
            {expandedLore[`vol-${currentVol.id}`] ? (
              <ChevronDown className="h-4 w-4 text-[#6B5B50]" />
            ) : (
              <ChevronRight className="h-4 w-4 text-[#6B5B50]" />
            )}
          </button>

          {expandedLore[`vol-${currentVol.id}`] && (
            <div className="border-t border-[#E6DCCB] bg-[#FAF6F0]/70 px-5 py-4 space-y-3 text-sm font-editorial leading-relaxed text-[#2A211C] whitespace-pre-line">
              {currentVol.prologue}
            </div>
          )}
        </section>
      )}

      {/* Drag & Drop Hint Banner */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E6DCCB] bg-[#FFFDF9]/80 px-4 py-2.5 text-xs text-[#5C4D43]">
        <div className="flex items-center gap-2">
          <GripVertical className="h-4 w-4 text-[#C59B27]" />
          <span>
            <strong>Tip:</strong> Drag &amp; drop any assigned book onto another quest card to{' '}
            <strong>move or swap</strong> books automatically, or click{' '}
            <strong className="text-[#1E3A2F]">⇄ Move / Swap</strong> on any card!
          </span>
        </div>
        <span className="text-[11px] italic text-[#8B3A4A]">
          All changes &amp; points recalculate automatically
        </span>
      </div>

      {/* Chapters Render */}
      {currentVol &&
        visibleChapters.map((chapter) => {
          const chPoints =
            chapter.coreQuests.reduce((acc, q) => {
              if (q.bookId && ledger.books[q.bookId]?.status === 'completed') {
                return acc + Number(q.points || 0);
              }
              return acc;
            }, 0) +
            (chapter.bonusQuests || []).reduce((acc, q) => {
              if (isBonusQuestCompleted(q)) {
                return acc + Number(q.points || 0);
              }
              return acc;
            }, 0);

          const chTokens =
            chapter.companionQuests.reduce((acc, q) => {
              if (q.bookId && ledger.books[q.bookId]?.status === 'completed') {
                return acc + Number(q.tokens || 0);
              }
              return acc;
            }, 0) +
            (chapter.bonusQuests || []).reduce((acc, q) => {
              if (isBonusQuestCompleted(q)) {
                return acc + Number(q.tokens || 0);
              }
              return acc;
            }, 0);

          const isBonusExpanded = !!expandedBonusChapters[chapter.id];
          const isChapterLoreOpen = !!expandedLore[`ch-${chapter.id}`];

          return (
            <section
              key={chapter.id}
              className="storybook-card rounded-2xl p-5 sm:p-6 space-y-6"
            >
              {/* Chapter Header */}
              <div className="flex flex-col gap-3 border-b border-[#E6DCCB] pb-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-xl text-xl text-white shadow-sm shrink-0"
                    style={{ backgroundColor: chapter.accent }}
                  >
                    {chapter.icon}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-lg font-bold text-[#1E3A2F] sm:text-xl">
                        {chapter.title}
                      </h3>
                      <span className="rounded-full bg-[#FAF6F0] border border-[#E6DCCB] px-2.5 py-0.5 text-[11px] font-semibold text-[#6B5B50]">
                        {chapter.season}
                      </span>
                    </div>
                    <p className="text-xs text-[#6B5B50]">
                      {chapter.subtitle ||
                        'Complete Core Quests for Realm Points & Companion Quests for Guild Tokens'}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-xl border border-[#C59B27]/50 bg-[#FAF4E4] px-3 py-1.5 text-xs font-bold text-[#7C5229]">
                    ✦ {chPoints} pts
                  </span>
                  <span className="rounded-xl border border-[#8B3A4A]/30 bg-[#F9EFF1] px-3 py-1.5 text-xs font-bold text-[#8B3A4A]">
                    ◈ {chTokens} tokens
                  </span>

                  {chapter.lore && (
                    <button
                      onClick={() => toggleLore(`ch-${chapter.id}`)}
                      className="inline-flex items-center gap-1 rounded-xl border border-[#C59B27]/50 bg-[#FAF6F0] px-3 py-1.5 text-xs font-semibold text-[#1E3A2F] transition hover:bg-[#F3EBDC]"
                    >
                      <BookOpen className="h-3.5 w-3.5 text-[#C59B27]" />
                      <span>{isChapterLoreOpen ? 'Hide Story' : 'Read Story'}</span>
                    </button>
                  )}

                  {chapter.storyGraphUrl && (
                    <a
                      href={chapter.storyGraphUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-xl border border-[#E6DCCB] bg-[#FFFDF9] px-3 py-1.5 text-xs font-semibold text-[#5C4D43] transition hover:border-[#C59B27] hover:text-[#1E3A2F]"
                    >
                      <ExternalLink className="h-3.5 w-3.5 text-[#8B3A4A]" />
                      <span>StoryGraph</span>
                    </a>
                  )}

                  <button
                    onClick={() =>
                      setCustomQuestModal({
                        open: true,
                        volumeId: currentVol.id,
                        chapterId: chapter.id
                      })
                    }
                    className="inline-flex items-center gap-1 rounded-xl border border-[#1E3A2F]/30 bg-[#EDF3F0] px-3 py-1.5 text-xs font-semibold text-[#1E3A2F] transition hover:bg-[#1E3A2F] hover:text-[#FFFDF9]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Add Custom Quest / Points</span>
                  </button>
                </div>
              </div>

              {/* Collapsible Chapter Lore */}
              {chapter.lore && isChapterLoreOpen && (
                <div className="rounded-xl border border-[#C59B27]/40 bg-[#FAF6F0] p-4 text-sm font-editorial leading-relaxed text-[#2A211C] whitespace-pre-line">
                  {chapter.lore}
                </div>
              )}

              {/* CORE QUESTS */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-display text-sm font-bold uppercase tracking-wider text-[#1E3A2F] flex items-center gap-2">
                    <Scroll className="h-4 w-4 text-[#C59B27]" />
                    <span>Core Quests (Realm Points)</span>
                  </h4>
                  <span className="text-xs text-[#6B5B50]">
                    {
                      chapter.coreQuests.filter(
                        (q) => q.bookId && ledger.books[q.bookId]?.status === 'completed'
                      ).length
                    }{' '}
                    / {chapter.coreQuests.length} Completed
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 lg:grid-cols-3">
                  {chapter.coreQuests.map((quest) => (
                    <OyayQuestCard
                      key={quest.id}
                      quest={quest}
                      section="core"
                      volumeId={currentVol.id}
                      chapterId={chapter.id}
                      book={quest.bookId ? ledger.books[quest.bookId] : null}
                      isDragOver={dragOverQuestId === quest.id}
                      onDragStart={() =>
                        setDragSource({
                          volumeId: currentVol.id,
                          chapterId: chapter.id,
                          section: 'core',
                          questId: quest.id,
                          bookId: quest.bookId
                        })
                      }
                      onDragOver={(e) => {
                        e.preventDefault();
                        setDragOverQuestId(quest.id);
                      }}
                      onDragLeave={() => setDragOverQuestId(null)}
                      onDrop={(e) => {
                        e.preventDefault();
                        setDragOverQuestId(null);
                        if (dragSource) {
                          moveOrSwapOyayBooks(dragSource, {
                            volumeId: currentVol.id,
                            chapterId: chapter.id,
                            section: 'core',
                            questId: quest.id
                          });
                          setDragSource(null);
                        }
                      }}
                      onToggleStatus={() => quest.bookId && toggleBookStatus(quest.bookId)}
                      onAssignClick={() =>
                        setSlotModal({
                          open: true,
                          mode: 'assign',
                          source: {
                            volumeId: currentVol.id,
                            chapterId: chapter.id,
                            section: 'core',
                            questId: quest.id,
                            prompt: formatQuestPrompt(quest)
                          }
                        })
                      }
                      onMoveSwapClick={() =>
                        setSlotModal({
                          open: true,
                          mode: 'moveswap',
                          source: {
                            volumeId: currentVol.id,
                            chapterId: chapter.id,
                            section: 'core',
                            questId: quest.id,
                            bookId: quest.bookId,
                            prompt: formatQuestPrompt(quest)
                          }
                        })
                      }
                      onUnassignClick={() => {
                        setOyayQuestBook(currentVol.id, chapter.id, 'core', quest.id, null);
                        showToast('Unassigned book back to your Master Bookshelf.', 'gold');
                      }}
                      onRollD6Inline={() =>
                        setDiceModal({
                          open: true,
                          sides: 6,
                          context: 'oyay-pages',
                          targetQuest: {
                            volumeId: currentVol.id,
                            chapterId: chapter.id,
                            section: 'core',
                            questId: quest.id
                          }
                        })
                      }
                      onUpdateReward={(val) =>
                        updateOyayQuestMeta(currentVol.id, chapter.id, 'core', quest.id, {
                          points: Math.max(0, Number(val) || 0)
                        })
                      }
                    />
                  ))}
                </div>
              </div>

              {/* COMPANION QUESTS */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-display text-sm font-bold uppercase tracking-wider text-[#8B3A4A] flex items-center gap-2">
                    <Award className="h-4 w-4 text-[#8B3A4A]" />
                    <span>Companion Quests (Guild Tokens)</span>
                  </h4>
                  <span className="text-xs text-[#6B5B50]">
                    {
                      chapter.companionQuests.filter(
                        (q) => q.bookId && ledger.books[q.bookId]?.status === 'completed'
                      ).length
                    }{' '}
                    / {chapter.companionQuests.length} Completed
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 lg:grid-cols-4">
                  {chapter.companionQuests.map((quest) => (
                    <OyayQuestCard
                      key={quest.id}
                      quest={quest}
                      section="companion"
                      volumeId={currentVol.id}
                      chapterId={chapter.id}
                      book={quest.bookId ? ledger.books[quest.bookId] : null}
                      isDragOver={dragOverQuestId === quest.id}
                      onDragStart={() =>
                        setDragSource({
                          volumeId: currentVol.id,
                          chapterId: chapter.id,
                          section: 'companion',
                          questId: quest.id,
                          bookId: quest.bookId
                        })
                      }
                      onDragOver={(e) => {
                        e.preventDefault();
                        setDragOverQuestId(quest.id);
                      }}
                      onDragLeave={() => setDragOverQuestId(null)}
                      onDrop={(e) => {
                        e.preventDefault();
                        setDragOverQuestId(null);
                        if (dragSource) {
                          moveOrSwapOyayBooks(dragSource, {
                            volumeId: currentVol.id,
                            chapterId: chapter.id,
                            section: 'companion',
                            questId: quest.id
                          });
                          setDragSource(null);
                        }
                      }}
                      onToggleStatus={() => quest.bookId && toggleBookStatus(quest.bookId)}
                      onAssignClick={() =>
                        setSlotModal({
                          open: true,
                          mode: 'assign',
                          source: {
                            volumeId: currentVol.id,
                            chapterId: chapter.id,
                            section: 'companion',
                            questId: quest.id,
                            prompt: formatQuestPrompt(quest)
                          }
                        })
                      }
                      onMoveSwapClick={() =>
                        setSlotModal({
                          open: true,
                          mode: 'moveswap',
                          source: {
                            volumeId: currentVol.id,
                            chapterId: chapter.id,
                            section: 'companion',
                            questId: quest.id,
                            bookId: quest.bookId,
                            prompt: formatQuestPrompt(quest)
                          }
                        })
                      }
                      onUnassignClick={() => {
                        setOyayQuestBook(currentVol.id, chapter.id, 'companion', quest.id, null);
                        showToast('Unassigned book back to your Master Bookshelf.', 'gold');
                      }}
                      onUpdateReward={(val) =>
                        updateOyayQuestMeta(currentVol.id, chapter.id, 'companion', quest.id, {
                          tokens: Math.max(0, Number(val) || 0)
                        })
                      }
                    />
                  ))}
                </div>
              </div>

              {/* COLLAPSIBLE BONUS / FESTIVAL & SIDE STORIES */}
              {chapter.bonusQuests && chapter.bonusQuests.length > 0 && (
                <div className="rounded-xl border border-[#E6DCCB] bg-[#FAF6F0]/80">
                  <button
                    onClick={() =>
                      setExpandedBonusChapters((prev) => ({
                        ...prev,
                        [chapter.id]: !prev[chapter.id]
                      }))
                    }
                    className="flex w-full items-center justify-between px-4 py-3 text-left transition hover:bg-[#FAF6F0]"
                  >
                    <div className="flex items-center gap-2">
                      <Sparkles className="h-4 w-4 text-[#C59B27]" />
                      <span className="font-display text-xs sm:text-sm font-bold text-[#1E3A2F]">
                        {chapter.bonusTitle || 'Side Stories & Festival'}
                      </span>
                      <span className="rounded-full bg-[#E6DCCB]/70 px-2 py-0.5 text-[11px] font-semibold text-[#5C4D43]">
                        {chapter.bonusQuests.filter(isBonusQuestCompleted).length} /{' '}
                        {chapter.bonusQuests.length} Completed
                      </span>
                    </div>
                    {isBonusExpanded ? (
                      <ChevronDown className="h-4 w-4 text-[#6B5B50]" />
                    ) : (
                      <ChevronRight className="h-4 w-4 text-[#6B5B50]" />
                    )}
                  </button>

                  {isBonusExpanded && (
                    <div className="grid grid-cols-1 gap-3 border-t border-[#E6DCCB] p-4 sm:grid-cols-2 lg:grid-cols-3">
                      {chapter.bonusQuests.map((bq) => {
                        const assignedBook = bq.bookId ? ledger.books[bq.bookId] : null;
                        const rewardLabel = formatBonusReward(bq.points, bq.tokens);

                        return (
                          <div
                            key={bq.id}
                            onDragOver={(e) => {
                              if (bq.isActivity) return;
                              e.preventDefault();
                              setDragOverQuestId(bq.id);
                            }}
                            onDragLeave={() => setDragOverQuestId(null)}
                            onDrop={(e) => {
                              if (bq.isActivity) return;
                              e.preventDefault();
                              setDragOverQuestId(null);
                              if (dragSource) {
                                moveOrSwapOyayBooks(dragSource, {
                                  volumeId: currentVol.id,
                                  chapterId: chapter.id,
                                  section: 'bonus',
                                  questId: bq.id
                                });
                                setDragSource(null);
                              }
                            }}
                            className={`rounded-xl border p-3 transition ${
                              dragOverQuestId === bq.id
                                ? 'border-[#C59B27] bg-[#FFF9EB] ring-2 ring-[#C59B27]/40'
                                : 'border-[#E6DCCB] bg-[#FFFDF9]'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-display text-xs font-bold text-[#8B3A4A]">
                                {bq.label}
                              </span>
                              <span className="rounded-md bg-[#FAF6F0] px-2 py-0.5 text-[10px] font-semibold text-[#7C5229]">
                                {rewardLabel}
                              </span>
                            </div>
                            <p className="mt-1 text-xs text-[#5C4D43]">{bq.prompt}</p>

                            {bq.isActivity ? (
                              <button
                                onClick={() => toggleActivityQuest(currentVol.id, chapter.id, bq)}
                                className={`mt-2.5 inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
                                  bq.completed
                                    ? 'border-[#2E6F40]/40 bg-[#EDF3F0] text-[#1E3A2F]'
                                    : 'border-[#E6DCCB] bg-[#FAF6F0] text-[#5C4D43] hover:border-[#C59B27]'
                                }`}
                              >
                                {bq.completed ? (
                                  <CheckSquare className="h-3.5 w-3.5 text-[#2E6F40]" />
                                ) : (
                                  <Square className="h-3.5 w-3.5 text-[#6B5B50]" />
                                )}
                                <span>{bq.completed ? 'Activity Completed' : 'Mark Complete'}</span>
                              </button>
                            ) : assignedBook ? (
                              <div
                                draggable
                                onDragStart={() =>
                                  setDragSource({
                                    volumeId: currentVol.id,
                                    chapterId: chapter.id,
                                    section: 'bonus',
                                    questId: bq.id,
                                    bookId: bq.bookId
                                  })
                                }
                                className="mt-2.5 flex items-center justify-between gap-2 rounded-lg border border-[#E6DCCB] bg-[#FAF6F0] px-2.5 py-1.5 cursor-grab active:cursor-grabbing"
                              >
                                <button
                                  onClick={() => toggleBookStatus(assignedBook.id)}
                                  className="flex items-center gap-1.5 text-left text-xs font-semibold text-[#1E3A2F] truncate"
                                >
                                  {assignedBook.status === 'completed' ? (
                                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#2E6F40]" />
                                  ) : (
                                    <Clock className="h-3.5 w-3.5 shrink-0 text-[#C59B27]" />
                                  )}
                                  <span className="truncate">{assignedBook.title}</span>
                                </button>
                                <button
                                  onClick={() =>
                                    setOyayQuestBook(
                                      currentVol.id,
                                      chapter.id,
                                      'bonus',
                                      bq.id,
                                      null
                                    )
                                  }
                                  className="text-[#6B5B50] hover:text-[#8B3A4A]"
                                  title="Unassign"
                                >
                                  <X className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            ) : (
                              <button
                                onClick={() =>
                                  setSlotModal({
                                    open: true,
                                    mode: 'assign',
                                    source: {
                                      volumeId: currentVol.id,
                                      chapterId: chapter.id,
                                      section: 'bonus',
                                      questId: bq.id,
                                      prompt: `${bq.label}: ${bq.prompt}`
                                    }
                                  })
                                }
                                className="mt-2.5 inline-flex items-center gap-1 rounded-lg border border-dashed border-[#C59B27]/60 px-2.5 py-1 text-[11px] font-semibold text-[#1E3A2F] hover:bg-[#FAF6F0]"
                              >
                                <Plus className="h-3 w-3" />
                                <span>Assign Side Read</span>
                              </button>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </section>
          );
        })}
    </main>
  );
}