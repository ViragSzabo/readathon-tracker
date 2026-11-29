import { useMemo } from 'react';
import {
  ArrowRight,
  BookMarked,
  BookOpen,
  Castle,
  CheckCircle2,
  Circle,
  Clock,
  Coffee,
  Compass,
  Dices,
  GraduationCap,
  Hourglass,
  Layers,
  PackageCheck,
  Plus,
  Sparkles,
  Star,
  Trophy,
  Users
} from 'lucide-react';
import { SHELF_OUTCOME_OPTIONS } from '../../data/characterDefaults';
import RealWorldMap from '../overview/RealWorldMap';
import { calculateLanguageAndPageStats } from '../../utils/languagePageMetrics';

export default function HomeOverviewSection({
  ledger,
  oyayStats,
  romanceopolyStats,
  probablyReadingStats,
  cosyWhimsathonStats,
  readYourBookshelfStats,
  journeyThroughTimeStats,
  bookAssignmentsMap,
  onNavigateTab,
  onOpenLanguage,
  onToggleBookStatus,
  onOpenAddBook,
  onOpenMatchEverywhere,
  onOpenDice
}) {
  const allBooks = useMemo(() => Object.values(ledger.books || {}), [ledger.books]);
  const characters = ledger.characters || {};
  const langStats = useMemo(() => calculateLanguageAndPageStats(ledger), [ledger]);

  // Library & Shelf Declutter Summary
  const librarySummary = useMemo(() => {
    const completed = allBooks.filter((b) => b.status === 'completed').length;
    const reading = allBooks.filter((b) => b.status === 'reading').length;
    const planned = allBooks.filter((b) => b.status === 'planned').length;

    let totalSlotsFilled = 0;
    let doubleDipBooks = 0;
    allBooks.forEach((b) => {
      const count = (bookAssignmentsMap[b.id] || []).length;
      totalSlotsFilled += count;
      if (count >= 2) doubleDipBooks += 1;
    });

    const outcomeCounts = {
      keep: allBooks.filter((b) => b.shelfOutcome === 'keep').length,
      gift: allBooks.filter((b) => b.shelfOutcome === 'gift').length,
      sell: allBooks.filter((b) => b.shelfOutcome === 'sell').length,
      digital: allBooks.filter((b) => b.shelfOutcome === 'digital').length,
      undecided: allBooks.filter((b) => !b.shelfOutcome || b.shelfOutcome === 'undecided').length
    };

    return {
      total: allBooks.length,
      completed,
      reading,
      planned,
      totalSlotsFilled,
      doubleDipBooks,
      outcomeCounts
    };
  }, [allBooks, bookAssignmentsMap]);

  // 6 Readathon Cards with live progress & next-step nudges
  const challengeCards = useMemo(() => {
    const romSeals = romanceopolyStats.achievements.filter((a) => a.unlocked).length;

    return [
      {
        id: 'oyay',
        title: 'Once Upon A Year',
        era: '2026–2027 • Active',
        icon: Castle,
        accent: '#1E3A2F',
        character: characters.oyay,
        primaryStat: `${oyayStats.totalPoints} pts • ${oyayStats.totalTokens} tokens`,
        progressLabel: `${oyayStats.mainCompleted} / ${oyayStats.mainTotal} Main Quests`,
        percent: Math.round((oyayStats.mainCompleted / Math.max(1, oyayStats.mainTotal)) * 100),
        nudge:
          oyayStats.mainCompleted < oyayStats.mainTotal
            ? `${oyayStats.mainTotal - oyayStats.mainCompleted} main quests remaining across Volumes 1 & 2`
            : 'All main quests complete! Explore Volume 2 or Side Chronicles.'
      },
      {
        id: 'romanceopoly',
        title: 'Romanceopoly 2027',
        era: '2027 Campus Board',
        icon: GraduationCap,
        accent: '#8B3A4A',
        character: characters.romanceopoly,
        primaryStat: `${romanceopolyStats.academicCompleted}/20 Spaces • ${romSeals} Seals`,
        progressLabel: `${romanceopolyStats.completedClubsCount}/4 Clubs • ${romanceopolyStats.completedEventsCount}/4 Events`,
        percent: Math.round((romanceopolyStats.academicCompleted / 20) * 100),
        nudge:
          romanceopolyStats.academicCompleted === 0
            ? `Major: ${ledger.romanceopoly.major} — Roll the Campus Dice to start!`
            : `${20 - romanceopolyStats.academicCompleted} board spaces left to earn your Degree.`
      },
      {
        id: 'probablyReading',
        title: 'Probably Reading Challenge',
        era: '2027 Party • 16 Chapters',
        icon: Star,
        accent: '#7C5229',
        character: characters.probablyReading,
        primaryStat: `⭐ ${probablyReadingStats.goldStars}/70 Stars • 🏺 ${probablyReadingStats.trinketsCount}/16`,
        progressLabel: `🎟️ ${probablyReadingStats.passesRemaining} Book Passes Left`,
        percent: Math.round((probablyReadingStats.goldStars / 70) * 100),
        nudge: probablyReadingStats.isChallengeComplete
          ? `${probablyReadingStats.trinketsCount} trinkets in your tin! Keep closing chapters.`
          : 'Close any 1 chapter (3–5 prompts) to unlock your first Trinket!'
      },
      {
        id: 'cosyWhimsathon',
        title: 'A Cosy Whimsathon',
        era: '2027 Party • 12 Months',
        icon: Coffee,
        accent: '#2E6F40',
        character: characters.cosyWhimsathon,
        primaryStat: `🫖 ${cosyWhimsathonStats.monthsCompleted}/12 Story Chapters`,
        progressLabel: `${cosyWhimsathonStats.totalPromptsCompleted}/24 Prompts Read`,
        percent: Math.round((cosyWhimsathonStats.monthsCompleted / 12) * 100),
        nudge:
          cosyWhimsathonStats.monthsCompleted === 0
            ? 'Pick Path A or Path B in January to start restoring Whimsimere Bookshop.'
            : `${12 - cosyWhimsathonStats.monthsCompleted} monthly story chapters left until Grand Reopening.`
      },
      {
        id: 'readYourBookshelf',
        title: '2027 Read Your Bookshelf',
        era: '2027 Party • Grammar Games',
        icon: BookMarked,
        accent: '#5B2C4A',
        character: characters.readYourBookshelf,
        primaryStat: `🔤 ${readYourBookshelfStats.completedCount}/12 Titles Solved`,
        progressLabel: `${readYourBookshelfStats.assignedCount}/12 Assigned`,
        percent: Math.round((readYourBookshelfStats.completedCount / 12) * 100),
        nudge: 'Use the auto-matcher inside this tab to spot grammar matches already on your shelf!'
      },
      {
        id: 'journeyThroughTime',
        title: '2027 Journey Through Time',
        era: '2027 Party • This or That',
        icon: Hourglass,
        accent: '#2B3A55',
        character: characters.journeyThroughTime,
        primaryStat: `⏳ ${journeyThroughTimeStats.monthsCompleted}/12 Eras Visited`,
        progressLabel: `${journeyThroughTimeStats.totalBooksCompleted} Era Reads Completed`,
        percent: Math.round((journeyThroughTimeStats.monthsCompleted / 12) * 100),
        nudge: 'Choose between rival historical eras each month (e.g., Titanic vs. Vikings).'
      }
    ];
  }, [
    characters,
    ledger.romanceopoly.major,
    oyayStats,
    romanceopolyStats,
    probablyReadingStats,
    cosyWhimsathonStats,
    readYourBookshelfStats,
    journeyThroughTimeStats
  ]);

  // Spotlight lists: Currently Reading / Planned TBR + Top Double-Dip Combos
  const spotlightReads = useMemo(() => {
    const active = allBooks.filter((b) => b.status === 'reading' || b.status === 'planned');
    return active.slice(0, 5);
  }, [allBooks]);

  const topComboBooks = useMemo(() => {
    return [...allBooks]
      .map((b) => ({ book: b, assignments: bookAssignmentsMap[b.id] || [] }))
      .filter((item) => item.assignments.length > 0)
      .sort((a, b) => b.assignments.length - a.assignments.length)
      .slice(0, 5);
  }, [allBooks, bookAssignmentsMap]);

  return (
    <main className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8 space-y-6">
      {/* 1. Welcome & How-It-Works Command Banner */}
      <section className="storybook-card relative overflow-hidden rounded-2xl p-5 sm:p-6">
        <div className="absolute right-0 top-0 h-40 w-40 -translate-y-10 translate-x-10 rounded-full bg-[#C59B27]/10 blur-2xl pointer-events-none" />
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C59B27]/50 bg-[#FAF4E4] px-3 py-1 text-xs font-semibold text-[#7C5229]">
              <Compass className="h-3.5 w-3.5" />
              <span>Command Center • 6 Readathons • 6 Separate Characters</span>
            </div>
            <h2 className="font-display text-2xl font-bold text-[#1E3A2F] sm:text-3xl">
              Welcome Back to Your Reading Realm
            </h2>
            <p className="font-editorial italic text-xs sm:text-sm text-[#5C4D43] leading-relaxed">
              Shop your bookshelves once and double-dip across six adventures: add a book to your{' '}
              <strong className="not-italic text-[#1E3A2F]">Master Bookshelf</strong>, use{' '}
              <strong className="not-italic text-[#8B3A4A]">Match Book Everywhere</strong> to check off prompts across multiple challenges, and watch your characters collect points, tokens, trinkets, and seals.
            </p>
          </div>

          {/* Quick-Start Action Buttons */}
          <div className="flex flex-wrap gap-2.5 shrink-0">
            <button
              onClick={onOpenAddBook}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#1E3A2F] px-4 py-2.5 text-xs font-semibold text-[#FFFDF9] shadow-sm transition hover:bg-[#274B3D]"
            >
              <Plus className="h-4 w-4 text-[#E6B84C]" />
              <span>Add Book to Shelf</span>
            </button>

            <button
              onClick={() => onOpenMatchEverywhere(allBooks[0]?.id || null)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#8B3A4A]/40 bg-[#F9EFF1] px-3.5 py-2.5 text-xs font-semibold text-[#8B3A4A] transition hover:brightness-95"
            >
              <Sparkles className="h-4 w-4" />
              <span>Match Book Everywhere</span>
            </button>

            <button
              onClick={onOpenDice}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#C59B27] bg-gradient-to-b from-[#FFF9EB] to-[#F5E8C7] px-3.5 py-2.5 text-xs font-semibold text-[#2A211C] transition hover:brightness-95"
            >
              <Dices className="h-4 w-4 text-[#8B3A4A]" />
              <span>Roll Fate Dice</span>
            </button>

            <button
              onClick={() => onNavigateTab('characters')}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E6DCCB] bg-[#FAF6F0] px-3.5 py-2.5 text-xs font-semibold text-[#1E3A2F] transition hover:border-[#C59B27]"
            >
              <Users className="h-4 w-4 text-[#7C5229]" />
              <span>Character Roster</span>
            </button>
          </div>
        </div>

        {/* 4 High-Level KPI Cards */}
        <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-[#E6DCCB] bg-[#FAF6F0] p-4">
            <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#5C4D43]">
              <span>Shelf Library</span>
              <BookOpen className="h-4 w-4 text-[#1E3A2F]" />
            </div>
            <div className="mt-1.5 font-display text-2xl font-bold text-[#1E3A2F]">
              {librarySummary.total} Books
            </div>
            <div className="mt-1 text-xs text-[#6B5B50]">
              ✅ {librarySummary.completed} Completed • 📖 {librarySummary.reading} Reading • 🗓️{' '}
              {librarySummary.planned} TBR
            </div>
          </div>

          <div className="rounded-xl border border-[#C59B27]/50 bg-gradient-to-b from-[#FFFDF9] to-[#FAF4E4] p-4">
            <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#7C5229]">
              <span>Double-Dip Power</span>
              <Layers className="h-4 w-4 text-[#C59B27]" />
            </div>
            <div className="mt-1.5 font-display text-2xl font-bold text-[#7C5229]">
              {librarySummary.totalSlotsFilled} Quests Filled
            </div>
            <div className="mt-1 text-xs text-[#6B5B50]">
              ✨ {librarySummary.doubleDipBooks} books matched to 2+ challenges
            </div>
          </div>

          <div className="rounded-xl border border-[#8B3A4A]/30 bg-gradient-to-b from-[#FFFDF9] to-[#F9EFF1] p-4">
            <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#8B3A4A]">
              <span>Collected Loot</span>
              <Trophy className="h-4 w-4 text-[#8B3A4A]" />
            </div>
            <div className="mt-1.5 font-display text-2xl font-bold text-[#8B3A4A]">
              {oyayStats.totalPoints} pts • {oyayStats.totalTokens} tkns
            </div>
            <div className="mt-1 text-xs text-[#6B5B50]">
              ⭐ {probablyReadingStats.goldStars} Stars • 🏺 {probablyReadingStats.trinketsCount}{' '}
              Trinkets • 🎓 {romanceopolyStats.achievements.filter((a) => a.unlocked).length} Seals
            </div>
          </div>

          <div className="rounded-xl border border-[#2E6F40]/30 bg-gradient-to-b from-[#FFFDF9] to-[#EDF3F0] p-4">
            <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#1E3A2F]">
              <span>Shelf Declutter</span>
              <PackageCheck className="h-4 w-4 text-[#2E6F40]" />
            </div>
            <div className="mt-1.5 font-display text-2xl font-bold text-[#1E3A2F]">
              {librarySummary.total - librarySummary.outcomeCounts.undecided} / {librarySummary.total}{' '}
              Sorted
            </div>
            <div className="mt-1 flex flex-wrap gap-1.5 text-[11px] text-[#5C4D43]">
              <span>💖 {librarySummary.outcomeCounts.keep}</span>
              <span>🎁 {librarySummary.outcomeCounts.gift}</span>
              <span>🏷️ {librarySummary.outcomeCounts.sell}</span>
              <span>📱 {librarySummary.outcomeCounts.digital}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Languages & Pages Read Breakdown */}
      <section className="storybook-card rounded-2xl p-5 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-display text-sm sm:text-base font-bold text-[#1E3A2F]">
              🌍 Languages &amp; Pages Read
            </h3>
            <p className="text-xs text-[#6B5B50]">
              <strong className="text-[#1E3A2F]">
                {langStats.totalPagesRead.toLocaleString()}
              </strong>{' '}
              pages completed ({langStats.totalPagesLogged.toLocaleString()} total pages on shelf) • Click any language to filter your bookshelf
            </p>
          </div>

          {langStats.languages.some((l) => l.language === 'Unspecified / Other') && (
            <button
              type="button"
              onClick={() => onOpenLanguage('Unspecified / Other')}
              className="rounded-lg border border-[#E6DCCB] bg-[#FAF6F0] px-2.5 py-1 text-[11px] font-semibold text-[#7C5229] hover:border-[#C59B27]"
            >
              Tag untagged books →
            </button>
          )}
        </div>

        {/* Stacked Visual Page Proportion Bar */}
        {langStats.totalPagesRead > 0 && (
          <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-[#E6DCCB]">
            {langStats.languages
              .filter((item) => item.pagesRead > 0)
              .map((item, idx) => {
                const barColors = [
                  '#1E3A2F',
                  '#8B3A4A',
                  '#2B547E',
                  '#C59B27',
                  '#5B2C4A',
                  '#2E6F40',
                  '#7C5229'
                ];
                const bg =
                  item.language === 'Unspecified / Other'
                    ? '#B8AA96'
                    : barColors[idx % barColors.length];
                const widthPct = Math.max(3, (item.pagesRead / langStats.totalPagesRead) * 100);
                return (
                  <div
                    key={item.language}
                    style={{ width: `${widthPct}%`, backgroundColor: bg }}
                    title={`${item.language}: ${item.pagesRead.toLocaleString()} pages (${item.pageSharePercent}%)`}
                    className="h-full border-r border-[#FFFDF9]/50 last:border-r-0 transition-all duration-500"
                  />
                );
              })}
          </div>
        )}

        {/* Interactive Language Pills */}
        <div className="flex flex-wrap gap-2">
          {langStats.languages.map((item) => {
            const isUnspecified = item.language === 'Unspecified / Other';
            return (
              <button
                key={item.language}
                type="button"
                onClick={() => onOpenLanguage(item.language)}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition hover:-translate-y-0.5 hover:border-[#C59B27] hover:shadow-xs ${
                  isUnspecified
                    ? 'border-dashed border-[#D6CBB8] bg-[#FAF6F0]/70 text-[#6B5B50]'
                    : 'border-[#E6DCCB] bg-[#FAF6F0] text-[#2A211C]'
                }`}
              >
                <span>{item.flag}</span>
                <span>{item.language}:</span>
                <span className="text-[#1E3A2F]">{item.completedBooks} read</span>
                {item.tbrBooks > 0 && (
                  <span className="rounded-full bg-[#F9EFF1] px-1.5 py-0.2 text-[10px] font-bold text-[#8B3A4A]">
                    +{item.tbrBooks} TBR
                  </span>
                )}
                {item.pagesRead > 0 && (
                  <span className="text-[11px] font-normal text-[#6B5B50]">
                    ({item.pagesRead.toLocaleString()} pgs)
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Interactive Real World Map */}
      <RealWorldMap
        challengeCards={challengeCards}
        onNavigateTab={onNavigateTab}
      />

      {/* 2. All 6 Readathons Overview Grid */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-display text-lg font-bold text-[#1E3A2F]">
              Your 6 Readathon Realms &amp; Characters
            </h3>
            <p className="text-xs text-[#6B5B50]">
              Click any challenge card to open its quests, board, or monthly prompts.
            </p>
          </div>
          <button
            onClick={() => onNavigateTab('characters')}
            className="text-xs font-semibold text-[#8B3A4A] hover:underline"
          >
            Customize all 6 characters →
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {challengeCards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.id}
                onClick={() => onNavigateTab(card.id)}
                className="storybook-card storybook-card-hover cursor-pointer overflow-hidden rounded-2xl flex flex-col justify-between"
              >
                <div>
                  {/* Colored Realm Strip */}
                  <div
                    className="flex items-center justify-between px-4 py-2 text-white"
                    style={{ backgroundColor: card.accent }}
                  >
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider">
                      <Icon className="h-3.5 w-3.5 text-[#E6B84C]" />
                      <span>{card.era}</span>
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 opacity-80" />
                  </div>

                  <div className="p-4 space-y-3">
                    {/* Challenge Title + Character Pill */}
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="font-display text-base font-bold text-[#1E3A2F]">
                          {card.title}
                        </h4>
                        <div className="mt-0.5 text-xs font-bold text-[#8B3A4A]">
                          {card.primaryStat}
                        </div>
                      </div>

                      {card.character && (
                        <div
                          onClick={(e) => {
                            e.stopPropagation();
                            onNavigateTab('characters');
                          }}
                          title={`${card.character.name} — ${card.character.title}`}
                          className="flex items-center gap-1.5 rounded-xl border border-[#E6DCCB] bg-[#FAF6F0] px-2.5 py-1 text-right hover:border-[#C59B27]"
                        >
                          <span className="text-base">{card.character.avatar}</span>
                          <div className="hidden sm:block">
                            <div className="text-[10px] font-bold text-[#1E3A2F] leading-tight">
                              {card.character.name}
                            </div>
                            <div className="text-[9px] text-[#6B5B50] leading-tight">Character</div>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Progress Bar */}
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-[11px] text-[#5C4D43]">
                        <span>{card.progressLabel}</span>
                        <span className="font-bold text-[#1E3A2F]">{card.percent}%</span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-[#E6DCCB]">
                        <div
                          className="h-full rounded-full transition-all duration-500"
                          style={{
                            width: `${Math.min(100, card.percent)}%`,
                            backgroundColor: card.accent
                          }}
                        />
                      </div>
                    </div>

                    {/* Next Milestone Nudge */}
                    <p className="rounded-lg border border-[#E6DCCB]/80 bg-[#FAF6F0]/80 px-2.5 py-1.5 text-[11px] text-[#4A3E36]">
                      {card.nudge}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Two-Column Spotlight: Active/TBR Queue & Top Combo Books */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {/* Left: Currently Reading & Planned TBR */}
        <div className="storybook-card rounded-2xl p-5 space-y-3.5">
          <div className="flex items-center justify-between border-b border-[#E6DCCB] pb-3">
            <div>
              <h3 className="font-display text-base font-bold text-[#1E3A2F]">
                Currently Reading &amp; TBR Queue
              </h3>
              <p className="text-xs text-[#6B5B50]">
                Click a status icon to mark a book finished or match it to new prompts.
              </p>
            </div>
            <button
              onClick={() => onNavigateTab('bookshelf')}
              className="text-xs font-semibold text-[#1E3A2F] hover:underline"
            >
              Full Shelf →
            </button>
          </div>

          {spotlightReads.length === 0 ? (
            <div className="rounded-xl border border-dashed border-[#C59B27]/60 bg-[#FAF6F0] p-6 text-center space-y-2">
              <p className="font-editorial italic text-sm text-[#4A3E36]">
                Every book in your ledger is currently marked Completed! Ready to pick your next shelf read?
              </p>
              <button
                onClick={onOpenAddBook}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#1E3A2F] px-3.5 py-2 text-xs font-semibold text-[#FFFDF9]"
              >
                <Plus className="h-3.5 w-3.5 text-[#E6B84C]" />
                <span>Add Next TBR Book</span>
              </button>
            </div>
          ) : (
            <div className="space-y-2">
              {spotlightReads.map((bk) => {
                const count = (bookAssignmentsMap[bk.id] || []).length;
                return (
                  <div
                    key={bk.id}
                    className="flex items-center justify-between gap-2 rounded-xl border border-[#E6DCCB] bg-[#FAF6F0]/70 px-3 py-2.5"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <button
                        onClick={() => onToggleBookStatus(bk.id)}
                        title="Cycle status: Completed / Reading / Planned"
                        className="shrink-0"
                      >
                        {bk.status === 'reading' ? (
                          <Clock className="h-4 w-4 text-[#C59B27]" />
                        ) : (
                          <Circle className="h-4 w-4 text-[#8B3A4A]" />
                        )}
                      </button>
                      <div className="min-w-0">
                        <div className="font-editorial text-xs sm:text-sm font-bold text-[#1E3A2F] truncate">
                          {bk.title}
                        </div>
                        <div className="text-[11px] text-[#6B5B50]">
                          {bk.status === 'reading' ? 'Currently Reading' : 'Planned TBR'} •{' '}
                          {count > 0 ? `Matched to ${count} prompt(s)` : 'Not matched yet'}
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => onOpenMatchEverywhere(bk.id)}
                      className="shrink-0 inline-flex items-center gap-1 rounded-lg border border-[#C59B27]/50 bg-[#FFFDF9] px-2.5 py-1 text-[11px] font-bold text-[#7C5229] hover:bg-[#FAF4E4]"
                    >
                      <Sparkles className="h-3 w-3" />
                      <span>Match</span>
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Right: Top Multi-Challenge Combo Books & Shelf Outcome Breakdown */}
        <div className="storybook-card rounded-2xl p-5 space-y-3.5">
          <div className="flex items-center justify-between border-b border-[#E6DCCB] pb-3">
            <div>
              <h3 className="font-display text-base font-bold text-[#1E3A2F]">
                Top Shelf MVPs &amp; Double-Dips
              </h3>
              <p className="text-xs text-[#6B5B50]">
                Books fulfilling the most prompts across your readathons.
              </p>
            </div>
            <button
              onClick={() => onOpenMatchEverywhere(topComboBooks[0]?.book.id || null)}
              className="text-xs font-semibold text-[#8B3A4A] hover:underline"
            >
              Build Combos →
            </button>
          </div>

          <div className="space-y-2">
            {topComboBooks.map(({ book, assignments }) => {
              const outcome =
                SHELF_OUTCOME_OPTIONS.find((o) => o.id === (book.shelfOutcome || 'undecided')) ||
                SHELF_OUTCOME_OPTIONS[0];
              return (
                <div
                  key={book.id}
                  className="flex items-center justify-between gap-2 rounded-xl border border-[#E6DCCB] bg-[#FAF6F0]/70 px-3 py-2.5"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <CheckCircle2
                      className={`h-4 w-4 shrink-0 ${
                        book.status === 'completed' ? 'text-[#2E6F40]' : 'text-[#C59B27]'
                      }`}
                    />
                    <div className="min-w-0">
                      <div className="font-editorial text-xs sm:text-sm font-bold text-[#2A211C] truncate">
                        {book.title}
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5 mt-0.5">
                        <span className="rounded-full bg-[#FAF4E4] border border-[#C59B27]/50 px-2 py-0.2 text-[10px] font-bold text-[#7C5229]">
                          {assignments.length}× Prompt{assignments.length > 1 ? 's' : ''}
                        </span>
                        <span className={`rounded-full border px-2 py-0.2 text-[10px] ${outcome.style}`}>
                          {outcome.badge}
                        </span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => onOpenMatchEverywhere(book.id)}
                    className="shrink-0 rounded-lg border border-[#E6DCCB] bg-[#FFFDF9] px-2.5 py-1 text-[11px] font-semibold text-[#1E3A2F] hover:border-[#C59B27]"
                  >
                    + Prompts
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}