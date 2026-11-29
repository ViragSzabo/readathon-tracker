import { useState } from 'react';
import { Dices, Plus, X } from 'lucide-react';

/**
 * ============================================================================
 * MODAL: INTERACTIVE FATE DICE ROLLER (D6 & D20)
 * ============================================================================
 */
export default function FateDiceModal({
  initialSides,
  context,
  oyayVolumes,
  romanceopolySpaces,
  onClose,
  onApplyOyayRoll,
  onJumpToAssign
}) {
  const [sides, setSides] = useState(initialSides || 6);
  const [rolling, setRolling] = useState(false);
  const [result, setResult] = useState(null);
  const [pickedPrompt, setPickedPrompt] = useState(null);

  const rollDie = (dieSides = sides) => {
    if (rolling) return;
    setRolling(true);
    setPickedPrompt(null);
    let count = 0;
    const timer = setInterval(() => {
      count += 1;
      setResult(Math.floor(Math.random() * dieSides) + 1);
      if (count >= 9) {
        clearInterval(timer);
        const finalVal = Math.floor(Math.random() * dieSides) + 1;
        setResult(finalVal);
        setRolling(false);

        if (dieSides === 20) {
          // Pick a random open prompt from OYAY or Romanceopoly
          const candidates = [];
          oyayVolumes.forEach((vol) => {
            vol.chapters.forEach((ch) => {
              ch.coreQuests.forEach((q) => {
                if (!q.bookId) {
                  candidates.push({
                    realm: 'oyay',
                    title: `OYAY ${vol.title.split(':')[0]} • Ch.${ch.number}`,
                    prompt: q.prompt,
                    source: {
                      volumeId: vol.id,
                      chapterId: ch.id,
                      section: 'core',
                      questId: q.id,
                      prompt: q.prompt
                    }
                  });
                }
              });
              ch.companionQuests.forEach((q) => {
                if (!q.bookId) {
                  candidates.push({
                    realm: 'oyay',
                    title: `OYAY ${vol.title.split(':')[0]} • Ch.${ch.number} Companion`,
                    prompt: q.prompt,
                    source: {
                      volumeId: vol.id,
                      chapterId: ch.id,
                      section: 'companion',
                      questId: q.id,
                      prompt: q.prompt
                    }
                  });
                }
              });
            });
          });
          romanceopolySpaces.forEach((sp) => {
            if (!sp.bookId) {
              candidates.push({
                realm: 'romanceopoly',
                title: `Romanceopoly 2027 • ${sp.landmark} (${sp.code})`,
                prompt: sp.prompt,
                source: {
                  type: 'board',
                  spaceIndex: sp.index,
                  prompt: `${sp.landmark}: ${sp.prompt}`
                }
              });
            }
          });
          if (candidates.length > 0) {
            const pick = candidates[(finalVal - 1) % candidates.length];
            setPickedPrompt(pick);
          }
        }
      }
    }, 60);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#2A211C]/60 p-4 backdrop-blur-xs">
      <div className="storybook-card w-full max-w-md rounded-2xl p-6 space-y-5 shadow-2xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Dices className="h-5 w-5 text-[#8B3A4A]" />
            <h3 className="font-display text-lg font-bold text-[#1E3A2F]">
              Oracle &amp; Fate Dice Roller
            </h3>
          </div>
          <button onClick={onClose} className="rounded-lg p-1 text-[#6B5B50] hover:bg-[#FAF6F0]">
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Die Type Selector */}
        <div className="grid grid-cols-2 gap-2 rounded-xl bg-[#FAF6F0] p-1 border border-[#E6DCCB]">
          <button
            onClick={() => {
              setSides(6);
              setResult(null);
              setPickedPrompt(null);
            }}
            className={`rounded-lg py-2 text-xs font-bold transition ${
              sides === 6 ? 'bg-[#1E3A2F] text-[#FFFDF9]' : 'text-[#5C4D43]'
            }`}
          >
            🎲 D6 (OYAY Pages &amp; Board)
          </button>
          <button
            onClick={() => {
              setSides(20);
              setResult(null);
              setPickedPrompt(null);
            }}
            className={`rounded-lg py-2 text-xs font-bold transition ${
              sides === 20 ? 'bg-[#8B3A4A] text-[#FFFDF9]' : 'text-[#5C4D43]'
            }`}
          >
            ✨ D20 (Random Prompt Oracle)
          </button>
        </div>

        {/* Animated Die Display */}
        <div className="flex flex-col items-center justify-center rounded-2xl border border-[#C59B27]/40 bg-gradient-to-b from-[#FAF6F0] to-[#F3E9D2] py-8">
          <div
            className={`flex h-24 w-24 items-center justify-center rounded-2xl border-2 border-[#C59B27] bg-[#1E3A2F] font-display text-4xl font-bold text-[#E6B84C] shadow-lg ${
              rolling ? 'animate-dice' : ''
            }`}
          >
            {result ?? `D${sides}`}
          </div>
          <p className="mt-3 text-xs font-medium text-[#5C4D43] text-center px-4">
            {sides === 6
              ? result
                ? `OYAY Page Challenge: Read a book with at least ${result * 100} pages!`
                : 'Roll a D6 × 100 for page prompts or board movement.'
              : result
              ? 'Fate has chosen an open prompt from your realms!'
              : 'Roll a D20 to let fate select your next open readathon prompt.'}
          </p>
        </div>

        {/* D20 Chosen Prompt Card */}
        {pickedPrompt && (
          <div className="rounded-xl border border-[#C59B27] bg-[#FFFDF9] p-3.5 space-y-2">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#8B3A4A]">
              {pickedPrompt.title}
            </div>
            <p className="text-xs font-medium text-[#2A211C]">{pickedPrompt.prompt}</p>
            <button
              onClick={() => onJumpToAssign(pickedPrompt)}
              className="inline-flex items-center gap-1 rounded-lg bg-[#1E3A2F] px-3 py-1.5 text-xs font-semibold text-[#FFFDF9]"
            >
              <Plus className="h-3.5 w-3.5 text-[#E6B84C]" />
              <span>Assign a Book to This Prompt</span>
            </button>
          </div>
        )}

        <div className="flex items-center justify-between gap-2">
          {context === 'oyay-pages' && result && !rolling ? (
            <button
              onClick={() => {
                onApplyOyayRoll(result);
                onClose();
              }}
              className="flex-1 rounded-xl bg-[#2E6F40] py-2.5 text-xs font-semibold text-white"
            >
              Apply {result} ({result * 100}+ pgs) to Quest
            </button>
          ) : (
            <button
              onClick={() => rollDie(sides)}
              disabled={rolling}
              className="flex-1 rounded-xl bg-[#1E3A2F] py-2.5 text-xs sm:text-sm font-semibold text-[#FFFDF9] shadow-sm hover:bg-[#274B3D]"
            >
              {rolling ? 'Rolling...' : `Roll D${sides}`}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
