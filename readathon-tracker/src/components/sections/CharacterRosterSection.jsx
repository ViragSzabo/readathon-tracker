import { useState } from 'react';
import {
  Award,
  Check,
  Edit3,
  Feather,
  Sparkles,
  Trophy,
  UserCheck
} from 'lucide-react';
import { CHARACTER_AVATAR_OPTIONS } from '../../data/characterDefaults';

export default function CharacterRosterSection({
  ledger,
  oyayStats,
  romanceopolyStats,
  probablyReadingStats,
  cosyWhimsathonStats,
  readYourBookshelfStats,
  journeyThroughTimeStats,
  onUpdateCharacter,
  onJumpToTab
}) {
  const [editingKey, setEditingKey] = useState(null);
  const [draft, setDraft] = useState({});

  const characters = ledger.characters || {};

  // Build realm-specific live status & loot lines for each separate character
  const realmDetails = {
    oyay: {
      tabId: 'oyay',
      badges: ledger.oyay.roles
        .filter((r) => r.active)
        .map((r) => `${r.icon} ${r.name}`),
      stats: [
        { label: 'Realm Points', value: oyayStats.totalPoints },
        { label: 'Guild Tokens', value: oyayStats.totalTokens },
        { label: 'Quests', value: `${oyayStats.mainCompleted}/${oyayStats.mainTotal}` }
      ],
      loot: []
    },
    romanceopoly: {
      tabId: 'romanceopoly',
      badges: [
        `Major: ${ledger.romanceopoly.major}`,
        `Minor: ${ledger.romanceopoly.minor}`,
        `Pawn: ${ledger.romanceopoly.pawnEmoji}`
      ],
      stats: [
        { label: 'Board Spaces', value: `${romanceopolyStats.academicCompleted}/20` },
        { label: 'Clubs', value: `${romanceopolyStats.completedClubsCount}/4` },
        { label: 'Seals', value: romanceopolyStats.achievements.filter((a) => a.unlocked).length }
      ],
      loot: romanceopolyStats.achievements
        .filter((a) => a.unlocked)
        .map((a) => `${a.icon} ${a.title}`)
    },
    probablyReading: {
      tabId: 'probablyReading',
      badges: [
        `🎟️ ${probablyReadingStats.passesRemaining} Passes Left`,
        probablyReadingStats.isChallengeComplete ? '✨ Chapter Closed!' : 'Open Tin'
      ],
      stats: [
        { label: 'Gold Stars', value: `${probablyReadingStats.goldStars}/70` },
        { label: 'Trinkets', value: `${probablyReadingStats.trinketsCount}/16` },
        { label: 'Passes Used', value: probablyReadingStats.passesUsed }
      ],
      loot: probablyReadingStats.closedChapters.map((c) => `${c.icon} ${c.name}`)
    },
    cosyWhimsathon: {
      tabId: 'cosyWhimsathon',
      badges: ['🏪 Whimsimere Bookshop', '🐈 Lore & Friends'],
      stats: [
        { label: 'Story Months', value: `${cosyWhimsathonStats.monthsCompleted}/12` },
        { label: 'Prompts Read', value: `${cosyWhimsathonStats.totalPromptsCompleted}/24` },
        {
          label: 'Shop Status',
          value:
            cosyWhimsathonStats.monthsCompleted >= 12
              ? 'Grand Open'
              : cosyWhimsathonStats.monthsCompleted >= 6
              ? 'Half Restored'
              : 'Fixer-Upper'
        }
      ],
      loot: []
    },
    readYourBookshelf: {
      tabId: 'readYourBookshelf',
      badges: ['🔤 The Grammar Games', '📚 Shelf Edition'],
      stats: [
        { label: 'Titles Solved', value: `${readYourBookshelfStats.completedCount}/12` },
        { label: 'Planned', value: `${readYourBookshelfStats.assignedCount}/12` },
        {
          label: 'Rank',
          value:
            readYourBookshelfStats.completedCount >= 12
              ? 'Master'
              : readYourBookshelfStats.completedCount >= 6
              ? 'Editor'
              : 'Apprentice'
        }
      ],
      loot: []
    },
    journeyThroughTime: {
      tabId: 'journeyThroughTime',
      badges: ['🕰️ This or That Eras', '🗺️ Time Atlas'],
      stats: [
        { label: 'Months Visited', value: `${journeyThroughTimeStats.monthsCompleted}/12` },
        { label: 'Era Reads', value: journeyThroughTimeStats.totalBooksCompleted },
        {
          label: 'Rank',
          value:
            journeyThroughTimeStats.monthsCompleted >= 12
              ? 'Time Lord'
              : journeyThroughTimeStats.monthsCompleted >= 6
              ? 'Voyager'
              : 'Cadet'
        }
      ],
      loot: []
    }
  };

  const startEditing = (char) => {
    setEditingKey(char.realmKey);
    setDraft({
      name: char.name,
      title: char.title,
      avatar: char.avatar,
      specialty: char.specialty,
      bio: char.bio
    });
  };

  const saveEditing = (realmKey) => {
    onUpdateCharacter(realmKey, {
      name: draft.name?.trim() || characters[realmKey].name,
      title: draft.title?.trim() || characters[realmKey].title,
      avatar: draft.avatar || characters[realmKey].avatar,
      specialty: draft.specialty?.trim() || '',
      bio: draft.bio?.trim() || ''
    });
    setEditingKey(null);
  };

  return (
    <main className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8 space-y-6">
      {/* Header Banner */}
      <section className="storybook-card rounded-2xl p-5 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-1.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C59B27]/50 bg-[#FAF4E4] px-3 py-1 text-xs font-semibold text-[#7C5229]">
              <Feather className="h-3.5 w-3.5" />
              <span>Separate Character Dossiers • One Hero per Realm</span>
            </div>
            <h2 className="font-display text-2xl font-bold text-[#1E3A2F] sm:text-3xl">
              Your Cast of Readers &amp; Adventurers
            </h2>
            <p className="font-editorial italic text-xs sm:text-sm text-[#6B5B50]">
              Each readathon has its own distinct character, stats, and collectible loot—customize any character&apos;s name, emblem, or backstory below.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="rounded-xl border border-[#C59B27]/50 bg-[#FAF4E4] px-4 py-2.5 text-center">
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#7C5229]">
                Active Cast
              </div>
              <div className="font-display text-xl font-bold text-[#1E3A2F]">6 Characters</div>
            </div>

            <div className="rounded-xl border border-[#8B3A4A]/30 bg-[#F9EFF1] px-4 py-2.5 text-center">
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#8B3A4A]">
                Trinkets &amp; Seals
              </div>
              <div className="font-display text-xl font-bold text-[#8B3A4A]">
                {probablyReadingStats.trinketsCount +
                  romanceopolyStats.achievements.filter((a) => a.unlocked).length}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6 Separate Character Cards */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {Object.values(characters).map((char) => {
          const meta = realmDetails[char.realmKey];
          const isEditing = editingKey === char.realmKey;

          return (
            <section
              key={char.realmKey}
              className="storybook-card overflow-hidden rounded-2xl flex flex-col justify-between"
            >
              {/* Top Ornamental Color Banner */}
              <div>
                <div
                  className="flex items-center justify-between px-5 py-2.5 text-white"
                  style={{ backgroundColor: char.accent || '#1E3A2F' }}
                >
                  <span className="font-display text-xs font-bold uppercase tracking-wider">
                    {char.challengeName}
                  </span>
                  <button
                    onClick={() => onJumpToTab(meta.tabId)}
                    className="rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold hover:bg-white/25"
                  >
                    Open Realm →
                  </button>
                </div>

                <div className="p-5 space-y-4">
                  {isEditing ? (
                    <div className="space-y-3">
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div>
                          <label className="block text-[11px] font-bold text-[#2A211C]">
                            Character Name
                          </label>
                          <input
                            value={draft.name}
                            onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                            className="mt-1 w-full rounded-xl border border-[#C59B27] bg-[#FAF6F0] px-3 py-1.5 text-sm font-bold text-[#1E3A2F]"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-bold text-[#2A211C]">
                            Title / Archetype
                          </label>
                          <input
                            value={draft.title}
                            onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                            className="mt-1 w-full rounded-xl border border-[#E6DCCB] bg-[#FAF6F0] px-3 py-1.5 text-xs text-[#2A211C]"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-[#2A211C]">
                          Choose Portrait Emblem
                        </label>
                        <div className="mt-1.5 flex flex-wrap gap-1.5">
                          {CHARACTER_AVATAR_OPTIONS.map((em) => (
                            <button
                              type="button"
                              key={em}
                              onClick={() => setDraft({ ...draft, avatar: em })}
                              className={`rounded-lg px-2 py-1 text-base transition ${
                                draft.avatar === em
                                  ? 'bg-[#1E3A2F] ring-2 ring-[#C59B27]'
                                  : 'bg-[#FAF6F0] hover:bg-[#E6DCCB]/60'
                              }`}
                            >
                              {em}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-[#2A211C]">
                          Specialty / Signature Trait
                        </label>
                        <input
                          value={draft.specialty}
                          onChange={(e) => setDraft({ ...draft, specialty: e.target.value })}
                          className="mt-1 w-full rounded-xl border border-[#E6DCCB] bg-[#FAF6F0] px-3 py-1.5 text-xs"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-[#2A211C]">
                          Backstory &amp; Reading Quest Note
                        </label>
                        <textarea
                          rows={2}
                          value={draft.bio}
                          onChange={(e) => setDraft({ ...draft, bio: e.target.value })}
                          className="mt-1 w-full rounded-xl border border-[#E6DCCB] bg-[#FAF6F0] px-3 py-1.5 text-xs"
                        />
                      </div>

                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => setEditingKey(null)}
                          className="rounded-xl border border-[#E6DCCB] px-3 py-1.5 text-xs font-semibold text-[#5C4D43]"
                        >
                          Cancel
                        </button>
                        <button
                          onClick={() => saveEditing(char.realmKey)}
                          className="inline-flex items-center gap-1 rounded-xl bg-[#1E3A2F] px-3.5 py-1.5 text-xs font-semibold text-white"
                        >
                          <Check className="h-3.5 w-3.5" />
                          <span>Save Character</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      {/* Portrait + Name + Edit Trigger */}
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3.5">
                          <div
                            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border-2 border-[#C59B27]/60 bg-[#FAF6F0] text-3xl shadow-inner"
                          >
                            {char.avatar}
                          </div>
                          <div>
                            <h3 className="font-display text-lg font-bold text-[#1E3A2F]">
                              {char.name}
                            </h3>
                            <p className="text-xs font-semibold text-[#8B3A4A]">{char.title}</p>
                            {char.specialty && (
                              <p className="mt-0.5 text-[11px] text-[#6B5B50]">{char.specialty}</p>
                            )}
                          </div>
                        </div>

                        <button
                          onClick={() => startEditing(char)}
                          className="inline-flex items-center gap-1 rounded-xl border border-[#E6DCCB] bg-[#FAF6F0] px-2.5 py-1.5 text-xs font-semibold text-[#5C4D43] hover:border-[#C59B27] hover:text-[#1E3A2F]"
                        >
                          <Edit3 className="h-3.5 w-3.5" />
                          <span>Customize</span>
                        </button>
                      </div>

                      {/* Character Bio */}
                      <p className="font-editorial italic text-xs leading-relaxed text-[#4A3E36]">
                        &ldquo;{char.bio}&rdquo;
                      </p>

                      {/* Active Realm Tags */}
                      {meta.badges.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {meta.badges.map((b, i) => (
                            <span
                              key={i}
                              className="rounded-full border border-[#E6DCCB] bg-[#FAF6F0] px-2.5 py-0.5 text-[11px] font-semibold text-[#2A211C]"
                            >
                              {b}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* 3 Live Stat Boxes */}
                      <div className="grid grid-cols-3 gap-2.5 pt-1">
                        {meta.stats.map((st) => (
                          <div
                            key={st.label}
                            className="rounded-xl border border-[#E6DCCB] bg-[#FAF6F0]/80 p-2.5 text-center"
                          >
                            <div className="text-[10px] font-bold uppercase tracking-wider text-[#6B5B50]">
                              {st.label}
                            </div>
                            <div className="mt-0.5 font-display text-base font-bold text-[#1E3A2F]">
                              {st.value}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Unlocked Loot / Seals if any */}
                      {meta.loot.length > 0 && (
                        <div className="rounded-xl border border-[#C59B27]/40 bg-[#FAF4E4]/60 p-2.5 space-y-1">
                          <div className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[#7C5229]">
                            <Trophy className="h-3 w-3" />
                            <span>Collected Loot &amp; Honors</span>
                          </div>
                          <div className="flex flex-wrap gap-1">
                            {meta.loot.map((item, idx) => (
                              <span
                                key={idx}
                                className="rounded-md bg-[#FFFDF9] border border-[#C59B27]/40 px-2 py-0.5 text-[10px] font-semibold text-[#1E3A2F]"
                              >
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </>
                  )}
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </main>
  );
}