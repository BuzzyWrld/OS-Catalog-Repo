'use client';

const TICKER_ITEMS = [
  'BE NEW', 'BE DIFFERENT', 'BREAK THE SCR!PT', 'BE REAL',
  'DROP 001', 'ACCESSIBLE ARMOR', 'FOR THE UNDERDOG', 'REBUILD',
];

export default function MarqueeTicker() {
  const doubled = [...TICKER_ITEMS, ...TICKER_ITEMS]; // seamless loop

  return (
    <div className="w-full overflow-hidden bg-white py-3 border-y border-white/10">
      <div className="marquee-inner">
        {doubled.map((item, i) => (
          <span key={i} className="flex items-center">
            <span
              className="text-black font-black text-sm uppercase tracking-[0.2em] px-6"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              {item}
            </span>
            <span className="text-black/30 text-xs">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
