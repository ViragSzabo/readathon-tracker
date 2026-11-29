import { useState, useEffect } from 'react';

/**
 * Celebratory Sparkle & Confetti Micro-Animation Component
 */
export default function ConfettiBurst({ triggerKey }) {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    if (!triggerKey) return;
    const colors = ['#C59B27', '#1E3A2F', '#8B3A4A', '#E6B84C', '#4E8B71'];
    const items = Array.from({ length: 28 }).map((_, i) => ({
      id: `${triggerKey}-${i}`,
      left: 15 + Math.random() * 70,
      delay: Math.random() * 0.25,
      duration: 1.1 + Math.random() * 0.7,
      color: colors[i % colors.length],
      size: 6 + Math.random() * 6,
      drift: (Math.random() - 0.5) * 140,
      shape: i % 3 === 0 ? '✦' : i % 3 === 1 ? '◆' : '●'
    }));
    const showTimer = setTimeout(() => setParticles(items), 0);
    const clearTimer = setTimeout(() => setParticles([]), 2000);
    return () => {
      clearTimeout(showTimer);
      clearTimeout(clearTimer);
    };
  }, [triggerKey]);

  if (!particles.length) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {particles.map((p) => (
        <span
          key={p.id}
          style={{
            position: 'absolute',
            left: `${p.left}%`,
            top: '38%',
            color: p.color,
            fontSize: `${p.size + 4}px`,
            animation: `ledgerSparkle ${p.duration}s cubic-bezier(0.22, 1, 0.36, 1) ${p.delay}s forwards`,
            '--drift-x': `${p.drift}px`
          }}
        >
          {p.shape}
        </span>
      ))}
    </div>
  );
}
