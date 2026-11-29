import { useEffect } from 'react';

export function useStorybookTheme() {
  useEffect(() => {
    const fontId = 'travelers-ledger-fonts';
    if (!document.getElementById(fontId)) {
      const link = document.createElement('link');
      link.id = fontId;
      link.rel = 'stylesheet';
      link.href =
        'https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600;700&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,400&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap';
      document.head.appendChild(link);
    }

    const styleId = 'travelers-ledger-styles';
    if (!document.getElementById(styleId)) {
      const style = document.createElement('style');
      style.id = styleId;
      style.textContent = `
        body {
          background-color: #FAF6F0;
          color: #2A211C;
          font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
        }
        .font-display {
          font-family: 'Cinzel', Georgia, serif;
        }
        .font-editorial {
          font-family: 'Playfair Display', Georgia, serif;
        }
        .parchment-bg {
          background-color: #FAF6F0;
          background-image:
            radial-gradient(at 15% 10%, rgba(197, 155, 39, 0.07) 0px, transparent 50%),
            radial-gradient(at 85% 90%, rgba(30, 58, 47, 0.06) 0px, transparent 50%);
        }
        .storybook-card {
          background-color: #FFFDF9;
          border: 1px solid #E6DCCB;
          box-shadow: 0 2px 10px rgba(42, 33, 28, 0.04);
        }
        .storybook-card-hover {
          transition: transform 0.18s ease, box-shadow 0.18s ease, border-color 0.18s ease;
        }
        .storybook-card-hover:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(42, 33, 28, 0.08);
          border-color: #C59B27;
        }
        @keyframes ledgerSparkle {
          0% {
            opacity: 1;
            transform: translate(0, 0) scale(0.7) rotate(0deg);
          }
          60% {
            opacity: 1;
          }
          100% {
            opacity: 0;
            transform: translate(var(--drift-x), -140px) scale(1.25) rotate(220deg);
          }
        }
        @keyframes diceWobble {
          0%, 100% { transform: rotate(0deg) scale(1); }
          20% { transform: rotate(-16deg) scale(1.08); }
          40% { transform: rotate(14deg) scale(1.12); }
          60% { transform: rotate(-10deg) scale(1.08); }
          80% { transform: rotate(8deg) scale(1.04); }
        }
        .animate-dice {
          animation: diceWobble 0.55s ease-in-out infinite;
        }
      `;
      document.head.appendChild(style);
    }
  }, []);
}