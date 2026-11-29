import { useState } from 'react';
import { ArrowLeftRight, CheckCircle2, Circle, Clock, Dices, Edit3, GripVertical, Plus } from 'lucide-react';

/**
 * ============================================================================
 * SUB-COMPONENT: OYAY QUEST CARD (Supports Drag/Drop, Swap, D6 Inline, Reward Edit)
 * ============================================================================
 */
export default function OyayQuestCard({
  quest,
  section,
  book,
  isDragOver,
  onDragStart,
  onDragOver,
  onDragLeave,
  onDrop,
  onToggleStatus,
  onAssignClick,
  onMoveSwapClick,
  onUnassignClick,
  onRollD6Inline,
  onUpdateReward
}) {
  const [editingReward, setEditingReward] = useState(false);
  const [rewardDraft, setRewardDraft] = useState(
    section === 'core' ? quest.points : quest.tokens
  );

  const isCompleted = book?.status === 'completed';
  const hasD6Roll = typeof quest.diceRoll === 'number';

  return (
    <div
      draggable={!!book}
      onDragStart={onDragStart}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
      className={`group relative flex flex-col justify-between rounded-xl border p-3.5 transition-all ${
        isDragOver
          ? 'border-[#C59B27] bg-[#FFF9EB] ring-2 ring-[#C59B27]/40 scale-[1.01]'
          : isCompleted
          ? 'border-[#2E6F40]/40 bg-gradient-to-b from-[#FFFDF9] to-[#F3F8F5]'
          : 'border-[#E6DCCB] bg-[#FFFDF9] hover:border-[#C59B27]/70'
      }`}
    >
      <div>
        {/* Top Row: Reward Badge & D6 Mini Roll if applicable */}
        <div className="flex items-center justify-between gap-2">
          {editingReward ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                onUpdateReward(rewardDraft);
                setEditingReward(false);
              }}
              className="flex items-center gap-1"
            >
              <input
                type="number"
                min={0}
                max={100}
                autoFocus
                value={rewardDraft}
                onChange={(e) => setRewardDraft(e.target.value)}
                className="w-14 rounded border border-[#C59B27] bg-[#FAF6F0] px-1.5 py-0.5 text-xs font-bold text-[#1E3A2F]"
              />
              <button
                type="submit"
                className="rounded bg-[#1E3A2F] px-1.5 py-0.5 text-[10px] font-bold text-white"
              >
                OK
              </button>
            </form>
          ) : (
            <button
              onClick={() => {
                setRewardDraft(section === 'core' ? quest.points : quest.tokens);
                setEditingReward(true);
              }}
              title="Click to customize point/token value"
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold transition ${
                section === 'core'
                  ? 'bg-[#FAF4E4] text-[#7C5229] border border-[#C59B27]/40 hover:border-[#C59B27]'
                  : 'bg-[#F9EFF1] text-[#8B3A4A] border border-[#8B3A4A]/30 hover:border-[#8B3A4A]'
              }`}
            >
              <span>
                {section === 'core' ? `✦ ${quest.points} pts` : `◈ ${quest.tokens} tokens`}
              </span>
              <Edit3 className="h-2.5 w-2.5 opacity-60" />
            </button>
          )}

          {hasD6Roll && (
            <button
              onClick={onRollD6Inline}
              title="Roll D6 for page requirement"
              className="inline-flex items-center gap-1 rounded-lg border border-[#C59B27]/50 bg-[#FAF6F0] px-2 py-0.5 text-[11px] font-semibold text-[#1E3A2F] hover:bg-[#FFF9EB]"
            >
              <Dices className="h-3 w-3 text-[#8B3A4A]" />
              <span>
                Rolled {quest.diceRoll} ({quest.diceRoll * 100}+ pgs)
              </span>
            </button>
          )}
        </div>

        {/* Quest Prompt Description */}
        <p className="mt-2 text-xs sm:text-[13px] font-medium leading-snug text-[#2A211C]">
          {quest.prompt}
        </p>
      </div>

      {/* Bottom Assigned Book Slot or Empty Slot CTA */}
      <div className="mt-3.5 pt-2.5 border-t border-[#E6DCCB]/70">
        {book ? (
          <div className="space-y-2">
            <div className="flex items-start justify-between gap-2 rounded-lg border border-[#E6DCCB] bg-[#FAF6F0] p-2">
              <div className="flex items-start gap-2 min-w-0">
                <button
                  onClick={onToggleStatus}
                  title="Click to cycle status: Completed / Reading / Planned"
                  className="mt-0.5 shrink-0"
                >
                  {book.status === 'completed' ? (
                    <CheckCircle2 className="h-4 w-4 text-[#2E6F40]" />
                  ) : book.status === 'reading' ? (
                    <Clock className="h-4 w-4 text-[#C59B27]" />
                  ) : (
                    <Circle className="h-4 w-4 text-[#8B3A4A]" />
                  )}
                </button>
                <div className="min-w-0">
                  <div className="font-editorial text-xs font-bold text-[#1E3A2F] leading-tight truncate">
                    {book.title}
                  </div>
                  <div className="mt-0.5 flex items-center gap-1.5 text-[10px] text-[#6B5B50]">
                    <span>
                      {book.status === 'completed'
                        ? 'Completed'
                        : book.status === 'reading'
                        ? 'Reading'
                        : 'Planned'}
                    </span>
                    {book.tag && <span>• {book.tag}</span>}
                  </div>
                </div>
              </div>
              <GripVertical
                className="h-4 w-4 shrink-0 cursor-grab text-[#9A8B7E]"
                title="Drag to move or swap"
              />
            </div>

            {/* Move/Swap & Unassign mini actions */}
            <div className="flex items-center justify-between text-[11px]">
              <button
                onClick={onMoveSwapClick}
                className="inline-flex items-center gap-1 font-semibold text-[#1E3A2F] hover:text-[#8B3A4A]"
              >
                <ArrowLeftRight className="h-3 w-3" />
                <span>Move / Swap</span>
              </button>
              <button
                onClick={onUnassignClick}
                className="text-[#7A6A5E] hover:text-[#8B3A4A]"
              >
                Unassign
              </button>
            </div>
          </div>
        ) : (
          <button
            onClick={onAssignClick}
            className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-dashed border-[#C59B27]/80 bg-[#FAF6F0]/60 py-2 text-xs font-semibold text-[#1E3A2F] transition hover:border-[#1E3A2F] hover:bg-[#EDF3F0]"
          >
            <Plus className="h-3.5 w-3.5 text-[#C59B27]" />
            <span>Assign Book</span>
          </button>
        )}
      </div>
    </div>
  );
}
