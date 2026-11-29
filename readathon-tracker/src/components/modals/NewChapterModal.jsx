import { useState } from 'react';
import { X } from 'lucide-react';

/**
 * ============================================================================
 * MODAL: ADD NEW CHAPTER TO VOLUME 2
 * ============================================================================
 */
export default function NewChapterModal({ onClose, onCreate }) {
  const [title, setTitle] = useState('');
  const [season, setSeason] = useState('Chapter Arc');
  const [icon, setIcon] = useState('✨');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#2A211C]/60 p-4 backdrop-blur-xs">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onCreate({ title, season, icon });
        }}
        className="storybook-card w-full max-w-md rounded-2xl p-6 space-y-4 shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-[#E6DCCB] pb-3">
          <h3 className="font-display text-lg font-bold text-[#1E3A2F]">
            Add New Chapter to Volume 2
          </h3>
          <button type="button" onClick={onClose} className="rounded-lg p-1 text-[#6B5B50]">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div>
          <label className="block text-xs font-bold text-[#2A211C]">Chapter Title</label>
          <input
            required
            autoFocus
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Chapter 2: The Starlit Archive"
            className="mt-1 w-full rounded-xl border border-[#E6DCCB] bg-[#FAF6F0] px-3 py-2 text-xs"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold text-[#2A211C]">Season / Theme</label>
            <input
              value={season}
              onChange={(e) => setSeason(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#E6DCCB] bg-[#FAF6F0] px-3 py-2 text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#2A211C]">Chapter Emblem</label>
            <div className="mt-1 flex gap-1.5">
              {['✨', '🧭', '🐉', '🕯️', '🌙'].map((em) => (
                <button
                  type="button"
                  key={em}
                  onClick={() => setIcon(em)}
                  className={`rounded-lg px-2 py-1 text-sm ${
                    icon === em ? 'bg-[#1E3A2F] text-white' : 'bg-[#FAF6F0]'
                  }`}
                >
                  {em}
                </button>
              ))}
            </div>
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
            Create Chapter
          </button>
        </div>
      </form>
    </div>
  );
}
