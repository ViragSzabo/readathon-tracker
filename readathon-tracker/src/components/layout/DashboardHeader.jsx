import { useRef } from 'react';
import {
  BookMarked,
  Castle,
  Coffee,
  Compass,
  Dices,
  Download,
  Feather,
  GraduationCap,
  Hourglass,
  Library,
  Plus,
  RotateCcw,
  Sparkles,
  Star,
  Upload,
  Users
} from 'lucide-react';

export default function DashboardHeader({
  activeTab,
  setActiveTab,
  oyayStats,
  romanceopolyStats,
  probablyReadingStats,
  cosyWhimsathonStats,
  readYourBookshelfStats,
  journeyThroughTimeStats,
  totalBooksCount,
  onOpenDice,
  onOpenMatchEverywhere,
  onOpenAddBook,
  onExportJson,
  onImportJson,
  onOpenReset
}) {
  const fileInputRef = useRef(null);

  const primaryTabs = [
    {
      id: 'home',
      label: 'Overview',
      detail: 'Command Center',
      icon: Compass,
      badge: '6 Realms'
    },
    {
      id: 'oyay',
      label: 'Once Upon A Year',
      detail: 'Volumes 1 & 2',
      icon: Castle,
      badge: `${oyayStats.totalPoints} pts • ${oyayStats.totalTokens} tokens`
    },
    {
      id: 'romanceopoly',
      label: 'Romanceopoly 2027',
      detail: 'Academic Board',
      icon: GraduationCap,
      badge: `${romanceopolyStats.academicCompleted}/20 Spaces`
    },
    {
      id: 'bookshelf',
      label: 'Master Bookshelf',
      detail: 'Library & Double-Dips',
      icon: Library,
      badge: `${totalBooksCount} Books`
    },
    {
      id: 'characters',
      label: 'Characters',
      detail: '6 Separate Dossiers',
      icon: Users,
      badge: 'Cast & Loot'
    }
  ];

  const partyTabs = [
    {
      id: 'probablyReading',
      label: 'Probably Reading',
      icon: Star,
      badge: `⭐ ${probablyReadingStats.goldStars}/70 • 🏺 ${probablyReadingStats.trinketsCount}/16`
    },
    {
      id: 'cosyWhimsathon',
      label: 'A Cosy Whimsathon',
      icon: Coffee,
      badge: `🫖 ${cosyWhimsathonStats.monthsCompleted}/12 Months`
    },
    {
      id: 'readYourBookshelf',
      label: 'Read Your Bookshelf',
      icon: BookMarked,
      badge: `🔤 ${readYourBookshelfStats.completedCount}/12 Grammar`
    },
    {
      id: 'journeyThroughTime',
      label: 'Journey Through Time',
      icon: Hourglass,
      badge: `⏳ ${journeyThroughTimeStats.monthsCompleted}/12 Eras`
    }
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-[#E6DCCB] bg-[#FFFDF9]/95 backdrop-blur-md shadow-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 py-3 lg:flex-row lg:items-center lg:justify-between">
          {/* Title & Crest */}
          <div
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-3 cursor-pointer"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#C59B27]/50 bg-[#1E3A2F] text-[#E6B84C] shadow-inner">
              <Feather className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-display text-base font-bold tracking-wide text-[#1E3A2F] sm:text-xl">
                  The Traveler&apos;s Reading Ledger
                </h1>
                <span className="hidden rounded-full border border-[#C59B27]/40 bg-[#FAF6F0] px-2.5 py-0.5 text-[11px] font-semibold text-[#8B3A4A] sm:inline-block">
                  6 Readathons • 2026–2027
                </span>
              </div>
              <p className="font-editorial italic text-xs text-[#6B5B50]">
                Enchanted Quest Chronicle &amp; Romantic Academia Tracker
              </p>
            </div>
          </div>

          {/* Utility Actions */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={onOpenMatchEverywhere}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#8B3A4A]/40 bg-[#F9EFF1] px-3 py-1.5 text-xs font-semibold text-[#8B3A4A] shadow-xs transition hover:brightness-95 active:scale-95"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Match Book Everywhere</span>
            </button>

            <button
              onClick={onOpenDice}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#C59B27] bg-gradient-to-b from-[#FFF9EB] to-[#F5E8C7] px-3 py-1.5 text-xs font-semibold text-[#2A211C] shadow-sm transition hover:brightness-95 active:scale-95"
            >
              <Dices className="h-4 w-4 text-[#8B3A4A]" />
              <span>Roll Fate Dice</span>
            </button>

            <button
              onClick={onOpenAddBook}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#1E3A2F] px-3.5 py-1.5 text-xs font-semibold text-[#FFFDF9] shadow-sm transition hover:bg-[#274B3D] active:scale-95"
            >
              <Plus className="h-4 w-4 text-[#E6B84C]" />
              <span>Add Book</span>
            </button>

            <div className="h-5 w-px bg-[#E6DCCB] mx-0.5 hidden sm:block" />

            <button
              onClick={onExportJson}
              title="Save / Export Backup JSON"
              className="inline-flex items-center gap-1 rounded-xl border border-[#E6DCCB] bg-[#FAF6F0] px-2.5 py-1.5 text-xs font-medium text-[#2A211C] transition hover:border-[#C59B27] hover:bg-[#FFFDF9]"
            >
              <Download className="h-3.5 w-3.5 text-[#1E3A2F]" />
              <span className="hidden md:inline">Export</span>
            </button>

            <button
              onClick={() => fileInputRef.current?.click()}
              title="Import Backup JSON"
              className="inline-flex items-center gap-1 rounded-xl border border-[#E6DCCB] bg-[#FAF6F0] px-2.5 py-1.5 text-xs font-medium text-[#2A211C] transition hover:border-[#C59B27] hover:bg-[#FFFDF9]"
            >
              <Upload className="h-3.5 w-3.5 text-[#1E3A2F]" />
              <span className="hidden md:inline">Import</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json"
              onChange={onImportJson}
              className="hidden"
            />

            <button
              onClick={onOpenReset}
              title="Reset to Default Pre-populated State"
              className="inline-flex items-center gap-1 rounded-xl border border-[#E6DCCB] bg-[#FAF6F0] px-2.5 py-1.5 text-xs font-medium text-[#8B3A4A] transition hover:border-[#8B3A4A]/50 hover:bg-[#FFFDF9]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span className="hidden md:inline">Reset</span>
            </button>
          </div>
        </div>

        {/* Row 1: Overview, Core Realms, Master Bookshelf & Characters */}
        <nav aria-label="Core dashboard sections" className="space-y-2 pb-2.5 pt-0.5">
          <div className="flex gap-2 overflow-x-auto">
            {primaryTabs.map((tab) => {
              const active = activeTab === tab.id;
              const TabIcon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex min-w-[165px] flex-1 shrink-0 items-center gap-2 rounded-xl px-3 py-2 text-left transition-all ${
                    active
                      ? 'bg-[#1E3A2F] text-[#FFFDF9] shadow-sm ring-1 ring-[#C59B27]/50'
                      : 'border border-[#E6DCCB] bg-[#FAF6F0] text-[#5C4D43] hover:border-[#C59B27] hover:text-[#2A211C]'
                  }`}
                >
                  <TabIcon
                    className={`h-4 w-4 shrink-0 ${active ? 'text-[#E6B84C]' : 'text-[#7C5229]'}`}
                  />
                  <span className="min-w-0">
                    <span className="block truncate text-xs font-bold">{tab.label}</span>
                    <span
                      className={`block truncate text-[10px] ${
                        active ? 'text-[#DDE7DF]' : 'text-[#8A7A6C]'
                      }`}
                    >
                      {tab.detail}
                    </span>
                  </span>
                  <span
                    className={`ml-auto shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium ${
                      active ? 'bg-[#FFFDF9]/15 text-[#E6B84C]' : 'bg-[#E6DCCB]/60 text-[#5C4D43]'
                    }`}
                  >
                    {tab.badge}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Row 2: 2027 Readathon Party */}
          <div className="flex items-center gap-1.5 overflow-x-auto">
            <span className="shrink-0 px-1 text-[10px] font-bold uppercase tracking-wider text-[#8B3A4A]">
              2027 Party:
            </span>
            {partyTabs.map((tab) => {
              const active = activeTab === tab.id;
              const TabIcon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-all ${
                    active
                      ? 'bg-[#8B3A4A] text-[#FFFDF9] shadow-sm ring-1 ring-[#C59B27]/60'
                      : 'border border-[#E6DCCB] bg-[#FFFDF9] text-[#5C4D43] hover:border-[#8B3A4A]/60 hover:text-[#2A211C]'
                  }`}
                >
                  <TabIcon
                    className={`h-3.5 w-3.5 ${active ? 'text-[#E6B84C]' : 'text-[#8B3A4A]'}`}
                  />
                  <span>{tab.label}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] ${
                      active ? 'bg-black/20 text-[#F9E7B2]' : 'bg-[#FAF6F0] text-[#6B5B50]'
                    }`}
                  >
                    {tab.badge}
                  </span>
                </button>
              );
            })}
          </div>
        </nav>
      </div>
    </header>
  );
}