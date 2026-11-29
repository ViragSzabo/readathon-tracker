export default function ResetConfirmModal({ onClose, onConfirm }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#2A211C]/60 p-4 backdrop-blur-xs">
      <div className="storybook-card w-full max-w-md rounded-2xl p-6 space-y-4 shadow-2xl">
        <h3 className="font-display text-lg font-bold text-[#8B3A4A]">
          Reset Reading Ledger to Default?
        </h3>
        <p className="text-xs sm:text-sm text-[#4A3E36] leading-relaxed">
          This will restore your original pre-populated Once Upon A Year Volume 1 progress (80 points, 18 tokens, 26 books) and clear any unsaved Romanceopoly or custom edits.
        </p>
        <div className="flex justify-end gap-2 pt-2">
          <button
            onClick={onClose}
            className="rounded-xl border border-[#E6DCCB] px-4 py-2 text-xs font-semibold text-[#5C4D43] hover:bg-[#FAF6F0]"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="rounded-xl bg-[#8B3A4A] px-4 py-2 text-xs font-semibold text-[#FFFDF9] hover:bg-[#6B2D3E]"
          >
            Yes, Restore Default
          </button>
        </div>
      </div>
    </div>
  );
}