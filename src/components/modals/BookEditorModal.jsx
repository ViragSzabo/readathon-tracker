import { useState, useMemo } from 'react';
import { Star, X } from 'lucide-react';
import { SPINE_PALETTE } from '../../romanceopoly/state/palette';

/**
 * ============================================================================
 * MODAL: ADD OR EDIT BOOK (Supports Direct Assignment & Double-Dipping)
 * ============================================================================
 */
export default function BookEditorModal({ book, presetTarget, oyayVolumes, romanceopolySpaces, onClose, onSave }) {
  const [title, setTitle] = useState(book?.title || '');
  const [author, setAuthor] = useState(book?.author || '');
  const [status, setStatus] = useState(book?.status || 'completed');
  const [pages, setPages] = useState(book?.pages || '');
  const [rating, setRating] = useState(book?.rating || 0);
  const [tag, setTag] = useState(book?.tag || '');
  const [color, setColor] = useState(book?.color || SPINE_PALETTE[0]);
  const [notes, setNotes] = useState(book?.notes || '');
  const [language, setLanguage] = useState(book?.language || '');

  // Optional direct slot selectors (allows double-dipping!)
  const [selectedOyayKey, setSelectedOyayKey] = useState(
    presetTarget?.oyay
      ? `${presetTarget.oyay.volumeId}|${presetTarget.oyay.chapterId}|${presetTarget.oyay.section}|${presetTarget.oyay.questId}`
      : ''
  );
  const [selectedRomSpaceIdx, setSelectedRomSpaceIdx] = useState(
    presetTarget?.romanceopoly?.type === 'board'
      ? String(presetTarget.romanceopoly.spaceIndex)
      : ''
  );

  // Flatten OYAY slots for easy dropdown
  const oyaySlotOptions = useMemo(() => {
    const list = [];
    oyayVolumes.forEach((vol) => {
      vol.chapters.forEach((ch) => {
        ch.coreQuests.forEach((q) => {
          list.push({
            key: `${vol.id}|${ch.id}|core|${q.id}`,
            label: `${vol.title.split(':')[0]} • Ch.${ch.number} Core: ${q.prompt}`
          });
        });
        ch.companionQuests.forEach((q) => {
          list.push({
            key: `${vol.id}|${ch.id}|companion|${q.id}`,
            label: `${vol.title.split(':')[0]} • Ch.${ch.number} Companion: ${q.prompt}`
          });
        });
      });
    });
    return list;
  }, [oyayVolumes]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    const targetLinks = {};
    if (selectedOyayKey) {
      const [volumeId, chapterId, section, questId] = selectedOyayKey.split('|');
      targetLinks.oyay = { volumeId, chapterId, section, questId };
    }
    if (selectedRomSpaceIdx !== '') {
      targetLinks.romanceopoly = {
        type: 'board',
        spaceIndex: Number(selectedRomSpaceIdx)
      };
    } else if (presetTarget?.romanceopoly && presetTarget.romanceopoly.type !== 'board') {
      targetLinks.romanceopoly = presetTarget.romanceopoly;
    }

    onSave(
      {
        id: book?.id,
        title: title.trim(),
        author: author.trim(),
        status,
        pages: pages ? Number(pages) : 0,
        rating: Number(rating) || 0,
        tag: tag.trim(),
        color,
        notes: notes.trim(),
        language: language.trim()
      },
      targetLinks
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#2A211C]/60 p-4 backdrop-blur-xs overflow-y-auto">
      <form
        onSubmit={handleSubmit}
        className="storybook-card w-full max-w-lg rounded-2xl p-6 space-y-4 shadow-2xl my-8"
      >
        <div className="flex items-center justify-between border-b border-[#E6DCCB] pb-3">
          <h3 className="font-display text-lg font-bold text-[#1E3A2F]">
            {book ? 'Edit Book & Quests' : 'Log a Book in Your Ledger'}
          </h3>
          <button type="button" onClick={onClose} className="rounded-lg p-1 text-[#6B5B50]">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="block text-xs font-bold text-[#2A211C]">Book Title *</label>
            <input
              required
              autoFocus
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., The Starless Sea"
              className="mt-1 w-full rounded-xl border border-[#E6DCCB] bg-[#FAF6F0] px-3 py-2 text-sm focus:border-[#C59B27] focus:bg-[#FFFDF9] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#2A211C]">Author</label>
            <input
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="Optional"
              className="mt-1 w-full rounded-xl border border-[#E6DCCB] bg-[#FAF6F0] px-3 py-2 text-xs focus:border-[#C59B27] focus:bg-[#FFFDF9] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#2A211C]">Reading Status</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#E6DCCB] bg-[#FAF6F0] px-3 py-2 text-xs font-semibold text-[#2A211C]"
            >
              <option value="completed">✅ Completed (Awards Pts/Tokens)</option>
              <option value="reading">📖 Currently Reading</option>
              <option value="planned">🗓️ Planned TBR</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#2A211C]">Pages</label>
            <input
              type="number"
              min={0}
              value={pages}
              onChange={(e) => setPages(e.target.value)}
              placeholder="e.g., 320"
              className="mt-1 w-full rounded-xl border border-[#E6DCCB] bg-[#FAF6F0] px-3 py-2 text-xs"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#2A211C]">Format / Language Tag</label>
            <input
              value={tag}
              onChange={(e) => setTag(e.target.value)}
              placeholder="🇭🇺 Hungarian, 🇬🇧 English, 🇳🇱 Dutch, 🇫🇷 French, 🇮🇹 Italian, 🇩🇪 German, 🇰🇷 Korean, 🇯🇵 Japanese"
              className="mt-1 w-full rounded-xl border border-[#E6DCCB] bg-[#FAF6F0] px-3 py-2 text-xs"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#2A211C]">Rating</label>
            <div className="mt-1.5 flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((s) => (
                <button
                  type="button"
                  key={s}
                  onClick={() => setRating(s)}
                  className="p-0.5"
                >
                  <Star
                    className={`h-4 w-4 ${
                      s <= rating ? 'fill-[#C59B27] text-[#C59B27]' : 'text-[#D6CBB8]'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#2A211C]">Spine Accent Color</label>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {SPINE_PALETTE.map((hex) => (
                <button
                  type="button"
                  key={hex}
                  onClick={() => setColor(hex)}
                  style={{ backgroundColor: hex }}
                  className={`h-5 w-5 rounded-full transition ${
                    color === hex ? 'ring-2 ring-[#C59B27] ring-offset-2' : ''
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Optional Dual-Readathon Quest Assignment (Double-Dipping!) */}
        <div className="rounded-xl border border-[#C59B27]/40 bg-[#FAF6F0] p-3.5 space-y-2.5">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#7C5229]">
            ✨ Optional Quest Slot Assignment (Supports Double-Dipping!)
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-[#1E3A2F]">
              🏰 Once Upon A Year Quest
            </label>
            <select
              value={selectedOyayKey}
              onChange={(e) => setSelectedOyayKey(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#E6DCCB] bg-[#FFFDF9] px-2.5 py-1.5 text-xs"
            >
              <option value="">— Leave unassigned / keep in Shelf Pool —</option>
              {oyaySlotOptions.map((opt) => (
                <option key={opt.key} value={opt.key}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-[#8B3A4A]">
              🎓 Romanceopoly 2027 Board Space
            </label>
            <select
              value={selectedRomSpaceIdx}
              onChange={(e) => setSelectedRomSpaceIdx(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#E6DCCB] bg-[#FFFDF9] px-2.5 py-1.5 text-xs"
            >
              <option value="">— None —</option>
              {romanceopolySpaces.map((sp) => (
                <option key={sp.id} value={sp.index}>
                  #{sp.index + 1} {sp.landmark} ({sp.code}) — {sp.prompt}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-[#2A211C]">Traveler Notes</label>
          <textarea
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Favorite quotes, cover details, or thoughts..."
            className="mt-1 w-full rounded-xl border border-[#E6DCCB] bg-[#FAF6F0] px-3 py-2 text-xs focus:border-[#C59B27] focus:bg-[#FFFDF9] focus:outline-none"
          />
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
            className="rounded-xl bg-[#1E3A2F] px-5 py-2 text-xs font-semibold text-[#FFFDF9] shadow-sm hover:bg-[#274B3D]"
          >
            Save to Ledger
          </button>
        </div>
      </form>
    </div>
  );
}
