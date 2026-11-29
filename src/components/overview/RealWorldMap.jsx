import { Compass, MapPin } from 'lucide-react';

export default function RealmWorldMap({ challengeCards, onNavigateTab }) {
  const mapNodes = [
    { id: 'oyay', x: 18, y: 26, landmark: 'Greywood Castle' },
    { id: 'romanceopoly', x: 52, y: 22, landmark: 'Romanceopoly Campus' },
    { id: 'probablyReading', x: 83, y: 28, landmark: 'Trinket Observatory' },
    { id: 'cosyWhimsathon', x: 22, y: 74, landmark: 'Whimsimere Bookshop' },
    { id: 'readYourBookshelf', x: 53, y: 76, landmark: 'Grand Lexicon Archive' },
    { id: 'journeyThroughTime', x: 82, y: 72, landmark: 'Chrononaut Clocktower' }
  ];

  const enrichedNodes = mapNodes
    .map((node) => {
      const card = challengeCards.find((c) => c.id === node.id);
      return card ? { ...node, ...card } : null;
    })
    .filter(Boolean);

  return (
    <section className="storybook-card overflow-hidden rounded-2xl p-4 sm:p-5 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Compass className="h-4 w-4 text-[#C59B27]" />
          <h3 className="font-display text-sm sm:text-base font-bold text-[#1E3A2F]">
            Cartography of the Reading Realms
          </h3>
        </div>
        <span className="text-[11px] italic text-[#6B5B50]">
          Click any landmark on the map to enter that readathon
        </span>
      </div>

      <div className="relative h-[340px] sm:h-[310px] w-full overflow-hidden rounded-xl border border-[#DFCEB6] bg-gradient-to-br from-[#F8F1E3] via-[#FAF6F0] to-[#EFE5D1]">
        <svg
          viewBox="0 0 1000 400"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full pointer-events-none"
        >
          <circle cx="180" cy="105" r="95" fill="none" stroke="#C59B27" strokeOpacity="0.14" strokeWidth="1.5" />
          <circle cx="520" cy="90" r="105" fill="none" stroke="#8B3A4A" strokeOpacity="0.12" strokeWidth="1.5" />
          <circle cx="830" cy="115" r="90" fill="none" stroke="#7C5229" strokeOpacity="0.14" strokeWidth="1.5" />
          <circle cx="220" cy="295" r="95" fill="none" stroke="#2E6F40" strokeOpacity="0.14" strokeWidth="1.5" />
          <circle cx="530" cy="300" r="95" fill="none" stroke="#5B2C4A" strokeOpacity="0.12" strokeWidth="1.5" />
          <circle cx="820" cy="290" r="95" fill="none" stroke="#2B3A55" strokeOpacity="0.14" strokeWidth="1.5" />

          <path
            d="M 180 105 Q 350 45, 520 90 T 830 115 Q 880 205, 820 290 Q 675 340, 530 300 T 220 295 Q 150 200, 180 105"
            fill="none"
            stroke="#8B6F47"
            strokeOpacity="0.45"
            strokeWidth="3"
            strokeDasharray="8 8"
          />
        </svg>

        <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center opacity-25">
          <div className="font-display text-xs tracking-[0.25em] text-[#7C5229]">
            ✦ N ✦
          </div>
          <div className="font-editorial italic text-[11px] text-[#7C5229]">
            Sea of Unread Tomes
          </div>
        </div>

        {enrichedNodes.map((node) => (
          <button
            key={node.id}
            type="button"
            onClick={() => onNavigateTab(node.id)}
            style={{ left: `${node.x}%`, top: `${node.y}%` }}
            className="group absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center text-center transition-transform hover:scale-105 focus:outline-none z-10"
          >
            <div
              className="relative flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full border-2 border-[#FFFDF9] text-xl shadow-md transition group-hover:ring-4 group-hover:ring-[#C59B27]/40"
              style={{ backgroundColor: node.accent }}
            >
              <span>{node.character?.avatar || '📍'}</span>
              <span className="absolute -bottom-1.5 -right-1.5 rounded-full border border-[#E6DCCB] bg-[#FFFDF9] px-1.5 py-0.2 text-[9px] font-bold text-[#1E3A2F] shadow-xs">
                {node.percent}%
              </span>
            </div>

            <div className="mt-1.5 max-w-[135px] rounded-lg border border-[#DFCEB6] bg-[#FFFDF9]/95 px-2 py-1 shadow-xs group-hover:border-[#C59B27]">
              <div className="flex items-center justify-center gap-0.5 text-[10px] font-bold text-[#1E3A2F] leading-tight truncate">
                <MapPin className="h-2.5 w-2.5 shrink-0 text-[#8B3A4A]" />
                <span className="truncate">{node.landmark}</span>
              </div>
              <div className="text-[9px] font-medium text-[#6B5B50] truncate">
                {node.title}
              </div>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}