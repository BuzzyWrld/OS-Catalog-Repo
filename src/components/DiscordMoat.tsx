'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const ACCENT = '#A89070';

export default function DiscordMoat() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-10%' });

  return (
    <section
      ref={ref}
      id="village"
      className="relative z-10 py-32 px-5 flex flex-col items-center text-center"
    >
      {/* Atmospheric background watermark */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden select-none"
        aria-hidden="true"
      >
        <span
          className="font-black leading-none tracking-tighter whitespace-nowrap"
          style={{
            fontSize: 'clamp(10rem, 30vw, 28rem)',
            fontFamily: "'Space Grotesk', sans-serif",
            color: 'rgba(168,144,112,0.04)',
          }}
        >
          PIVOT
        </span>
      </div>

      <motion.div
        className="relative z-10 max-w-2xl mx-auto flex flex-col items-center"
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.85, ease: 'easeOut' }}
      >
        <span
          className="block text-xs uppercase tracking-[0.45em] mb-6"
          style={{ color: 'rgba(168,144,112,0.55)', fontFamily: "'Space Mono', monospace" }}
        >
          — The Village
        </span>

        <h2
          className="font-black tracking-tighter leading-tight mb-6"
          style={{
            fontSize: 'clamp(2.8rem, 7vw, 7rem)',
            fontFamily: "'Space Grotesk', sans-serif",
            color: '#f0ece4',
          }}
        >
          You are not alone<br />in the pivot.
        </h2>

        <p
          className="text-base leading-relaxed mb-12 max-w-md"
          style={{ color: 'rgba(240,236,228,0.5)' }}
        >
          Off Scr!pt is more than merch. It&apos;s the community of builders
          who lost the original plan and chose to rebuild anyway. The Discord
          is where the real ones gather.
        </p>

        <motion.a
          href="https://discord.gg/sb9ryyG82E"
          target="_blank"
          rel="noopener noreferrer"
          className="group relative inline-flex items-center gap-3 px-8 py-4 font-black uppercase tracking-widest text-sm transition-all duration-300"
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            background: ACCENT,
            color: '#0a0805',
          }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          <span>🎮</span>
          <span>Join the Discord</span>
          <span className="text-xs opacity-70">→</span>
        </motion.a>

        <p
          className="mt-5 text-xs uppercase tracking-widest"
          style={{ color: 'rgba(168,144,112,0.35)', fontFamily: "'Space Mono', monospace" }}
        >
          Powered by Aurelian Labs
        </p>
      </motion.div>
    </section>
  );
}
