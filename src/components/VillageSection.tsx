'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export default function VillageSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-15%' });

  return (
    <section
      ref={ref}
      id="village"
      className="relative bg-zinc-950 py-32 px-6 md:px-12 lg:px-20 overflow-hidden"
    >
      <div className="noise-overlay" />

      {/* Background text — editorial watermark */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
        aria-hidden="true"
      >
        <span
          className="text-white/[0.03] font-black leading-none tracking-tighter whitespace-nowrap"
          style={{ fontSize: 'clamp(8rem, 25vw, 22rem)', fontFamily: "'Space Grotesk', sans-serif" }}
        >
          PIVOT
        </span>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span
            className="block text-white/30 uppercase tracking-[0.4em] text-xs mb-6"
            style={{ fontFamily: "'Space Mono', monospace" }}
          >
            — The Village
          </span>

          <h2
            className="text-white font-black leading-tight tracking-tighter mb-8"
            style={{ fontSize: 'clamp(2.5rem, 6vw, 6rem)', fontFamily: "'Space Grotesk', sans-serif" }}
          >
            You are not alone<br />in the pivot.
          </h2>

          <p className="text-white/60 text-lg leading-relaxed max-w-2xl mb-12">
            Off Scr!pt is more than merch. It&apos;s a community of builders who lost
            the original plan and chose to rebuild anyway. Join the Discord. Connect
            with the network. Share the pivot.
          </p>

          {/* CTA cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Discord */}
            <motion.a
              href="https://discord.gg/offscript"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative p-8 border border-white/10 bg-zinc-900/50 hover:bg-zinc-900 hover:border-white/25 transition-all duration-400 block"
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.6 }}
              whileHover={{ y: -4 }}
            >
              <div className="flex items-start gap-4">
                <span className="text-3xl">🎮</span>
                <div>
                  <p
                    className="text-white font-black text-xl mb-2"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    Off Scr!pt Discord
                  </p>
                  <p className="text-white/50 text-sm leading-relaxed">
                    Daily conversations with builders, founders, and creators
                    who are rewriting their story.
                  </p>
                  <span
                    className="mt-4 inline-block text-white/40 group-hover:text-white text-xs uppercase tracking-widest transition-colors duration-300"
                    style={{ fontFamily: "'Space Mono', monospace" }}
                  >
                    Join the server →
                  </span>
                </div>
              </div>
            </motion.a>

            {/* Aurelian Labs */}
            <motion.a
              href="https://aurelian.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative p-8 border border-white/10 bg-zinc-900/50 hover:bg-zinc-900 hover:border-white/25 transition-all duration-400 block"
              initial={{ opacity: 0, x: 20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.45, duration: 0.6 }}
              whileHover={{ y: -4 }}
            >
              <div className="flex items-start gap-4">
                <span className="text-3xl">⚡</span>
                <div>
                  <p
                    className="text-white font-black text-xl mb-2"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    Aurelian Labs
                  </p>
                  <p className="text-white/50 text-sm leading-relaxed">
                    The infrastructure behind the pivot. AI tools, capital
                    markets insights, and systems built for underdogs.
                  </p>
                  <span
                    className="mt-4 inline-block text-white/40 group-hover:text-white text-xs uppercase tracking-widest transition-colors duration-300"
                    style={{ fontFamily: "'Space Mono', monospace" }}
                  >
                    Explore →
                  </span>
                </div>
              </div>
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
