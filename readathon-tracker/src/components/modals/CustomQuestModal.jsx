import { useState } from 'react';
import { X } from 'lucide-react';

/**
 * ============================================================================
 * MODAL: CREATE CUSTOM QUEST / EXTRA POINTS
 * ============================================================================
 */
export default function CustomQuestModal({ onClose, onCreate }) {
  const [prompt, setPrompt] = useState('');
  const [rewardType, setRewardType] = useState('points');
  const [rewardAmount, setRewardAmount] = useState(5);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#2A211C]/60 p-4 backdrop-blur-xs">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!prompt.trim()) return;
          onCreate({ prompt: prompt.trim(), rewardType, rewardAmount });
        }}
        className="storybook-card w-full max-w-md rounded-2xl p-6 space-y-4 shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-[#E6DCCB] pb-3">
          <h3 className="font-display text-lg font-bold text-[#1E3A2F]">
            Create Custom Quest or Bonus Points
          </h3>
          <button type="button" onClick={onClose} className="rounded-lg p-1 text-[#6B5B50]">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div>
          <label className="block text-xs font-bold text-[#2A211C]">Quest Prompt *</label>
          <input
            required
            autoFocus
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g., Read a book in Hungarian or finish a series finale"
            className="mt-1 w-full rounded-xl border border-[#E6DCCB] bg-[#FAF6F0] px-3 py-2 text-xs focus:border-[#C59B27] focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold text-[#2A211C]">Reward Type</label>
            <select
              value={rewardType}
              onChange={(e) => {
                setRewardType(e.target.value);
                setRewardAmount(e.target.value === 'points' ? 5 : 3);
              }}
              className="mt-1 w-full rounded-xl border border-[#E6DCCB] bg-[#FAF6F0] px-3 py-2 text-xs font-semibold"
            >
              <option value="points">✦ Realm Points (Core)</option>
              <option value="tokens">◈ Guild Tokens (Companion)</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold text-[#2A211C]">Amount</label>
            <input
              type="number"
              min={1}
              max={100}
              value={rewardAmount}
              onChange={(e) => setRewardAmount(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#E6DCCB] bg-[#FAF6F0] px-3 py-2 text-xs font-bold"
            />
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-[#E6DCCB] px-4 py-2 text-xs font-semibold text-[#5C4D43]"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="rounded-xl bg-[#1E3A2F] px-4 py-2 text-xs font-semibold text-[#FFFDF9]"
          >
            Add Quest
          </button>
        </div>
      </form>
    </div>
  );
}
