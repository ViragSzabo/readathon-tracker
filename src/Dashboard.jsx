import { useState, useEffect } from 'react';
import { Sparkles } from 'lucide-react';
import ConfettiBurst from './components/common/ConfettiBurst';
import DashboardHeader from './components/layout/DashboardHeader';
import FateDiceModal from './components/modals/FateDiceModal';
import BookEditorModal from './components/modals/BookEditorModal';
import QuestSlotModal from './components/modals/QuestSlotModal';
import CustomQuestModal from './components/modals/CustomQuestModal';
import NewChapterModal from './components/modals/NewChapterModal';
import ResetConfirmModal from './components/modals/ResetConfirmModal';
import MatchBookEverywhereModal from './components/modals/MatchBookEverywhereModal';
import HomeOverviewSection from './components/sections/HomeOverviewSection';
import OyaySection from './components/sections/OyaySection';
import RomanceopolySection from './components/sections/RomanceopolySection';
import BookshelfSection from './components/sections/BookshelfSection';
import CharacterRosterSection from './components/sections/CharacterRosterSection';
import ProbablyReadingSection from './components/sections/ProbablyReadingSection';
import CosyWhimsathonSection from './components/sections/CosyWhimsathonSection';
import ReadYourBookshelfSection from './components/sections/ReadYourBookshelfSection';
import JourneyThroughTimeSection from './components/sections/JourneyThroughTimeSection';
import { useStorybookTheme } from './hooks/useStorybookTheme';
import { useLedgerActions } from './hooks/useLedgerActions';
import DashboardFooter from './components/layout/DashboardFooter';
import { calculateLanguageAndPageStats } from './utils/languagePageMetrics';

export default function Dashboard() {
  useStorybookTheme();

  // Notifications & Celebrations
  const [confettiKey, setConfettiKey] = useState(0);
  const [toast, setToast] = useState(null);

  const showToast = (message, tone = 'emerald') => setToast({ message, tone, id: Date.now() });
  const triggerCelebration = () => setConfettiKey((k) => k + 1);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(t);
  }, [toast]);

  // Core Ledger State & Domain Actions
  const {
    ledger,
    setLedger,
    oyayStats,
    romanceopolySpaces,
    romanceopolyStats,
    probablyReadingStats,
    cosyWhimsathonStats,
    readYourBookshelfStats,
    journeyThroughTimeStats,
    bookAssignmentsMap,
    updateCharacterProfile,
    toggleBookStatus,
    updateBookShelfOutcome,
    setOyayQuestBook,
    moveOrSwapOyayBooks,
    updateOyayQuestMeta,
    assignRomanceopolySlot,
    assignProbablyReadingSlot,
    assignCosyWhimsathonSlot,
    assignReadYourBookshelfSlot,
    assignJourneyThroughTimeSlot,
    setJourneyTimeChoice,
    assignPartySlotFromModal,
    toggleBookPromptAssignment,
    handleSaveBook,
    handleDeleteBook,
    addCustomQuest,
    addVolume2Chapter,
    handleExportJson,
    handleImportJson,
    handleConfirmReset
  } = useLedgerActions({ showToast, triggerCelebration });

  // AFTER ledger is returned from useLedgerActions!
  const langStats = calculateLanguageAndPageStats(ledger);

  // Navigation & Section UI State (defaults to 'home' Overview!)
  const [activeTab, setActiveTab] = useState('home');
  const [activeVolumeId, setActiveVolumeId] = useState('vol-1');
  const [chapterFilter, setChapterFilter] = useState('all');
  const [expandedBonusChapters, setExpandedBonusChapters] = useState({});
  const [editingTravelerName, setEditingTravelerName] = useState(false);
  const [editingGoal, setEditingGoal] = useState(false);
  const [activeRoleTooltip, setActiveRoleTooltip] = useState(null);

  // Romanceopoly UI State
  const [romViewMode, setRomViewMode] = useState('board');
  const [romAddonTab, setRomAddonTab] = useState('clubs');
  const [isPawnRolling, setIsPawnRolling] = useState(false);
  const [lastBoardRoll, setLastBoardRoll] = useState(null);
  const [editingSpaceIdx, setEditingSpaceIdx] = useState(null);
  const [editingSpaceDraft, setEditingSpaceDraft] = useState('');

  // Bookshelf UI State
  const [shelfFilter, setShelfFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Languages State
  const [initialShelfLanguage, setInitialShelfLanguage] = useState('all');

  // Drag & Drop State
  const [dragSource, setDragSource] = useState(null);
  const [dragOverQuestId, setDragOverQuestId] = useState(null);

  // Modals State
  const [diceModal, setDiceModal] = useState({ open: false, sides: 6, context: 'general', targetQuest: null });
  const [bookModal, setBookModal] = useState({ open: false, book: null, presetTarget: null });
  const [slotModal, setSlotModal] = useState({ open: false, mode: 'assign', source: null });
  const [matchModal, setMatchModal] = useState({ open: false, bookId: null });
  const [customQuestModal, setCustomQuestModal] = useState({ open: false, volumeId: 'vol-1', chapterId: 'vol1-ch1' });
  const [newChapterModal, setNewChapterModal] = useState(false);
  const [resetModalOpen, setResetModalOpen] = useState(false);

  const handleRollBoardDice = () => {
    if (isPawnRolling) return;
    setIsPawnRolling(true);
    let ticks = 0;
    const interval = setInterval(() => {
      ticks += 1;
      const tempRoll = Math.floor(Math.random() * 6) + 1;
      setLastBoardRoll(tempRoll);
      if (ticks >= 8) {
        clearInterval(interval);
        const finalRoll = Math.floor(Math.random() * 6) + 1;
        setLastBoardRoll(finalRoll);
        setIsPawnRolling(false);
        setLedger((prev) => ({
          ...prev,
          romanceopoly: {
            ...prev.romanceopoly,
            pawnPosition: (prev.romanceopoly.pawnPosition + finalRoll) % 20
          }
        }));
        triggerCelebration();
      }
    }, 65);
  };

  return (
    <div className="min-h-screen parchment-bg text-[#2A211C] pb-16">
      <ConfettiBurst triggerKey={confettiKey} />

      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-xl border border-[#C59B27]/50 bg-[#1E3A2F] px-4 py-3 text-sm font-medium text-[#FFFDF9] shadow-xl transition-all">
          <Sparkles className="h-4 w-4 text-[#E6B84C] shrink-0" />
          <span>{toast.message}</span>
        </div>
      )}

      <DashboardHeader
        activeTab={activeTab}
        setActiveTab={(tabId) => {
          setInitialShelfLanguage('all');
          setActiveTab(tabId);
        }}
        oyayStats={oyayStats}
        romanceopolyStats={romanceopolyStats}
        probablyReadingStats={probablyReadingStats}
        cosyWhimsathonStats={cosyWhimsathonStats}
        readYourBookshelfStats={readYourBookshelfStats}
        journeyThroughTimeStats={journeyThroughTimeStats}
        totalBooksCount={Object.keys(ledger.books).length}
        onOpenDice={() => setDiceModal({ open: true, sides: 6, context: 'general', targetQuest: null })}
        onOpenMatchEverywhere={() =>
          setMatchModal({ open: true, bookId: Object.keys(ledger.books)[0] || null })
        }
        onOpenAddBook={() => setBookModal({ open: true, book: null, presetTarget: null })}
        onExportJson={handleExportJson}
        onImportJson={handleImportJson}
        onOpenReset={() => setResetModalOpen(true)}
      />

      {activeTab === 'home' && (
        <HomeOverviewSection
          ledger={ledger}
          oyayStats={oyayStats}
          romanceopolyStats={romanceopolyStats}
          probablyReadingStats={probablyReadingStats}
          cosyWhimsathonStats={cosyWhimsathonStats}
          readYourBookshelfStats={readYourBookshelfStats}
          journeyThroughTimeStats={journeyThroughTimeStats}
          bookAssignmentsMap={bookAssignmentsMap}
          onNavigateTab={(tabId) => setActiveTab(tabId)}
          onToggleBookStatus={toggleBookStatus}
          onOpenAddBook={() => setBookModal({ open: true, book: null, presetTarget: null })}
          onOpenMatchEverywhere={(bookId) => setMatchModal({ open: true, bookId })}
          onOpenDice={() =>
            setDiceModal({ open: true, sides: 6, context: 'general', targetQuest: null })
          }
          onOpenLanguage={(language) => {
            setInitialShelfLanguage(language);
            setActiveTab('bookshelf');
          }}
        />
      )}

      {activeTab === 'oyay' && (
        <OyaySection
          {...{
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
          }}
        />
      )}

      {activeTab === 'romanceopoly' && (
        <RomanceopolySection
          {...{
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
          }}
        />
      )}

      {activeTab === 'bookshelf' && (
        <BookshelfSection
          {...{
            bookAssignmentsMap,
            handleDeleteBook,
            ledger,
            searchQuery,
            setBookModal,
            setLedger,
            setSearchQuery,
            setShelfFilter,
            setStatusFilter,
            shelfFilter,
            statusFilter,
            toggleBookStatus,
            onUpdateShelfOutcome: updateBookShelfOutcome,
            onOpenMatchEverywhere: (bookId) => setMatchModal({ open: true, bookId }),
            initialLanguageFilter: {initialShelfLanguage}          
          }}
        />
      )}

      {activeTab === 'characters' && (
        <CharacterRosterSection
          ledger={ledger}
          oyayStats={oyayStats}
          romanceopolyStats={romanceopolyStats}
          probablyReadingStats={probablyReadingStats}
          cosyWhimsathonStats={cosyWhimsathonStats}
          readYourBookshelfStats={readYourBookshelfStats}
          journeyThroughTimeStats={journeyThroughTimeStats}
          onUpdateCharacter={updateCharacterProfile}
          onJumpToTab={(tabId) => setActiveTab(tabId)}
        />
      )}

      {activeTab === 'probablyReading' && (
        <ProbablyReadingSection
          ledger={ledger}
          probablyReadingStats={probablyReadingStats}
          onAssignClick={(source) => setSlotModal({ open: true, mode: 'assign-party', source })}
          onClearSlot={(chapterId, promptId) => assignProbablyReadingSlot(chapterId, promptId, null)}
          onToggleBookStatus={toggleBookStatus}
        />
      )}

      {activeTab === 'cosyWhimsathon' && (
        <CosyWhimsathonSection
          ledger={ledger}
          cosyWhimsathonStats={cosyWhimsathonStats}
          onAssignClick={(source) => setSlotModal({ open: true, mode: 'assign-party', source })}
          onClearSlot={(monthId, pathKey) => assignCosyWhimsathonSlot(monthId, pathKey, null)}
          onToggleBookStatus={toggleBookStatus}
        />
      )}

      {activeTab === 'readYourBookshelf' && (
        <ReadYourBookshelfSection
          ledger={ledger}
          readYourBookshelfStats={readYourBookshelfStats}
          onAssignClick={(source) => setSlotModal({ open: true, mode: 'assign-party', source })}
          onQuickAssign={(promptId, bookId) => assignReadYourBookshelfSlot(promptId, bookId)}
          onClearSlot={(promptId) => assignReadYourBookshelfSlot(promptId, null)}
          onToggleBookStatus={toggleBookStatus}
        />
      )}

      {activeTab === 'journeyThroughTime' && (
        <JourneyThroughTimeSection
          ledger={ledger}
          journeyThroughTimeStats={journeyThroughTimeStats}
          onSelectSide={setJourneyTimeChoice}
          onAssignClick={(source) => setSlotModal({ open: true, mode: 'assign-party', source })}
          onClearSlot={(monthId, side) => assignJourneyThroughTimeSlot(monthId, side, null)}
          onToggleBookStatus={toggleBookStatus}
        />
      )}

      {matchModal.open && (
        <MatchBookEverywhereModal
          initialBookId={matchModal.bookId}
          ledger={ledger}
          romanceopolySpaces={romanceopolySpaces}
          onTogglePrompt={toggleBookPromptAssignment}
          onClose={() => setMatchModal({ open: false, bookId: null })}
        />
      )}

      {diceModal.open && (
        <FateDiceModal
          initialSides={diceModal.sides}
          context={diceModal.context}
          targetQuest={diceModal.targetQuest}
          oyayVolumes={ledger.oyay.volumes}
          romanceopolySpaces={romanceopolySpaces}
          books={ledger.books}
          onClose={() => setDiceModal({ open: false, sides: 6, context: 'general', targetQuest: null })}
          onApplyOyayRoll={(rollVal) => {
            if (!diceModal.targetQuest) return;
            const { volumeId, chapterId, section, questId } = diceModal.targetQuest;
            updateOyayQuestMeta(volumeId, chapterId, section, questId, { diceRoll: rollVal });
            showToast(`Rolled ${rollVal}! Updated quest requirement to ${rollVal * 100}+ pages.`, 'emerald');
            triggerCelebration();
          }}
          onJumpToAssign={(target) => {
            setDiceModal({ open: false, sides: 6, context: 'general', targetQuest: null });
            setActiveTab(target.realm === 'oyay' ? 'oyay' : 'romanceopoly');
            setSlotModal({
              open: true,
              mode: target.realm === 'oyay' ? 'assign' : 'assign-rom',
              source: target.source
            });
          }}
        />
      )}

      {bookModal.open && (
        <BookEditorModal
          book={bookModal.book}
          presetTarget={bookModal.presetTarget}
          oyayVolumes={ledger.oyay.volumes}
          romanceopolySpaces={romanceopolySpaces}
          onClose={() => setBookModal({ open: false, book: null, presetTarget: null })}
          onSave={(payload, targetLinks) => {
            handleSaveBook(payload, targetLinks);
            setBookModal({ open: false, book: null, presetTarget: null });
          }}
        />
      )}

      {slotModal.open && (
        <QuestSlotModal
          mode={slotModal.mode}
          source={slotModal.source}
          books={ledger.books}
          oyayVolumes={ledger.oyay.volumes}
          onClose={() => setSlotModal({ open: false, mode: 'assign', source: null })}
          onSelectExistingBook={(bookId) => {
            if (slotModal.mode === 'assign') {
              const { volumeId, chapterId, section, questId } = slotModal.source;
              setOyayQuestBook(volumeId, chapterId, section, questId, bookId);
              showToast(`Assigned "${ledger.books[bookId]?.title}" to quest!`, 'emerald');
            } else if (slotModal.mode === 'assign-rom') {
              assignRomanceopolySlot(slotModal.source, bookId);
            } else if (slotModal.mode === 'assign-party') {
              assignPartySlotFromModal(slotModal.source, bookId);
            }
            setSlotModal({ open: false, mode: 'assign', source: null });
          }}
          onCreateNewBookForSlot={() => {
            const preset =
              slotModal.mode === 'assign'
                ? { oyay: slotModal.source }
                : slotModal.mode === 'assign-rom'
                ? { romanceopoly: slotModal.source }
                : { party: slotModal.source };
            setSlotModal({ open: false, mode: 'assign', source: null });
            setBookModal({ open: true, book: null, presetTarget: preset });
          }}
          onMoveSwapTarget={(target) => {
            moveOrSwapOyayBooks(slotModal.source, target);
            setSlotModal({ open: false, mode: 'assign', source: null });
          }}
        />
      )}

      {customQuestModal.open && (
        <CustomQuestModal
          onClose={() => setCustomQuestModal({ open: false, volumeId: 'vol-1', chapterId: 'vol1-ch1' })}
          onCreate={(data) => {
            addCustomQuest(customQuestModal.volumeId, customQuestModal.chapterId, data);
            setCustomQuestModal({ open: false, volumeId: 'vol-1', chapterId: 'vol1-ch1' });
          }}
        />
      )}

      {newChapterModal && (
        <NewChapterModal
          onClose={() => setNewChapterModal(false)}
          onCreate={(data) => {
            addVolume2Chapter(data);
            setNewChapterModal(false);
          }}
        />
      )}

      {resetModalOpen && (
        <ResetConfirmModal
          onClose={() => setResetModalOpen(false)}
          onConfirm={() => {
            handleConfirmReset();
            setResetModalOpen(false);
          }}
        />
      )}

      <DashboardFooter
        totalBooks={Object.keys(ledger.books).length}
        totalPagesRead={langStats.totalPagesRead}
        onExportJson={handleExportJson}
      />
    </div>
  );
}