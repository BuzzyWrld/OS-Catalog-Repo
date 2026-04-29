'use client';

const TICKER_TEXT = 'ONE WEEK UNTIL NEW THREE PIECES ///';
// Repeat enough times to fill any screen width at any font size
const ITEMS = Array.from({ length: 10 }, () => TICKER_TEXT);

export default function ScarcityTicker() {
  const doubled = [...ITEMS, ...ITEMS]; // seamless loop

  return (
    <div
      className="relative z-10 w-full overflow-hidden py-3"
      style={{
        borderTop: '1px solid rgba(168,144,112,0.25)',
        borderBottom: '1px solid rgba(168,144,112,0.25)',
        background: 'rgba(0,0,0,0.45)',
        backdropFilter: 'blur(6px)',
      }}
    >
      <div className="marquee-inner">
        {doubled.map((text, i) => (
          <span key={i} className="flex items-center shrink-0">
            <span
              className="font-black text-sm uppercase tracking-[0.22em] px-7"
              style={{ color: '#A89070', fontFamily: "'Space Grotesk', sans-serif" }}
            >
              {text}
            </span>
            <span style={{ color: 'rgba(168,144,112,0.4)', fontSize: '0.65rem' }}>◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}
