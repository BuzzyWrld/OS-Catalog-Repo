'use client';

import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

export default function FooterSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-10%' });
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitted'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    // Beehiiv subscription endpoint — replace PUBLICATION_ID with actual value
    const beehiivUrl = `https://embeds.beehiiv.com/api/publications/PUBLICATION_ID/subscriptions`;
    fetch(beehiivUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    }).finally(() => {
      setStatus('submitted');
      setEmail('');
    });
  };

  return (
    <footer ref={ref} className="relative bg-black border-t border-white/5 py-24 px-6 md:px-12 lg:px-20 overflow-hidden">
      <div className="noise-overlay" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">

          {/* Left — brand identity */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <h3
              className="text-white font-black leading-none tracking-tighter mb-4"
              style={{ fontSize: 'clamp(3rem, 7vw, 7rem)', fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Off<br />Scr!pt
            </h3>
            <p className="text-white/40 text-sm max-w-xs leading-relaxed">
              Be New. Be Different. Break The Scr!pt. Be Real.
            </p>
            <div className="mt-8 flex gap-6">
              <a
                href="#"
                className="text-white/30 hover:text-white transition-colors duration-200 text-xs uppercase tracking-widest"
                style={{ fontFamily: "'Space Mono', monospace" }}
              >
                Instagram
              </a>
              <a
                href="#"
                className="text-white/30 hover:text-white transition-colors duration-200 text-xs uppercase tracking-widest"
                style={{ fontFamily: "'Space Mono', monospace" }}
              >
                TikTok
              </a>
              <a
                href="#"
                className="text-white/30 hover:text-white transition-colors duration-200 text-xs uppercase tracking-widest"
                style={{ fontFamily: "'Space Mono', monospace" }}
              >
                Discord
              </a>
            </div>
          </motion.div>

          {/* Right — Beehiiv newsletter */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.7 }}
          >
            <span
              className="block text-white/30 uppercase tracking-[0.4em] text-xs mb-4"
              style={{ fontFamily: "'Space Mono', monospace" }}
            >
              — Newsletter
            </span>
            <h4
              className="text-white font-black text-2xl md:text-3xl tracking-tight mb-3"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Start Earning Smarter.
            </h4>
            <p className="text-white/40 text-sm leading-relaxed mb-8">
              Drops, builder content, and capital-market insights for the underdog entrepreneur.
              No spam. Just signal.
            </p>

            {status === 'submitted' ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="border border-white/20 px-6 py-4"
              >
                <p className="text-white font-black tracking-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  You&apos;re in. ✦
                </p>
                <p className="text-white/40 text-xs mt-1">Check your inbox for confirmation.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="flex-1 bg-transparent border border-white/20 text-white placeholder-white/20 px-4 py-3 text-sm focus:outline-none focus:border-white/50 transition-colors duration-200"
                  style={{ fontFamily: "'Space Mono', monospace" }}
                />
                <button
                  type="submit"
                  className="bg-white text-black font-black uppercase tracking-widest text-xs px-6 py-3 hover:bg-zinc-200 transition-colors duration-200 whitespace-nowrap"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  Subscribe →
                </button>
              </form>
            )}
          </motion.div>
        </div>

        {/* Bottom bar */}
        <motion.div
          className="mt-20 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <p
            className="text-white/20 text-xs"
            style={{ fontFamily: "'Space Mono', monospace" }}
          >
            © {new Date().getFullYear()} Off Scr!pt. All rights reserved.
          </p>
          <p
            className="text-white/20 text-xs"
            style={{ fontFamily: "'Space Mono', monospace" }}
          >
            Powered by Aurelian Labs
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
