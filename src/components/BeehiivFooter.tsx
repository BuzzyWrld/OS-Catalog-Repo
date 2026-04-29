'use client';

import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const ACCENT = '#A89070';

export default function BeehiivFooter() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-10%' });
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'done'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || status !== 'idle') return;
    setStatus('loading');

    // Replace PUBLICATION_ID with your Beehiiv publication ID
    fetch('https://embeds.beehiiv.com/api/publications/PUBLICATION_ID/subscriptions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    }).finally(() => {
      setStatus('done');
      setEmail('');
    });
  };

  return (
    <footer
      ref={ref}
      className="relative z-10 py-24 px-5 flex flex-col items-center text-center"
      style={{ borderTop: '1px solid rgba(168,144,112,0.15)' }}
    >
      <motion.div
        className="w-full max-w-xl flex flex-col items-center"
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        {/* Brand wordmark */}
        <p
          className="font-black tracking-tighter leading-none mb-3"
          style={{
            fontSize: 'clamp(2.5rem, 8vw, 6rem)',
            fontFamily: "'Space Grotesk', sans-serif",
            color: ACCENT,
          }}
        >
          Off Scr!pt
        </p>
        <p
          className="text-xs uppercase tracking-[0.4em] mb-16"
          style={{ color: 'rgba(168,144,112,0.4)', fontFamily: "'Space Mono', monospace" }}
        >
          Where the fall becomes the foundation.
        </p>

        {/* Newsletter */}
        <span
          className="block text-xs uppercase tracking-[0.4em] mb-4"
          style={{ color: 'rgba(168,144,112,0.55)', fontFamily: "'Space Mono', monospace" }}
        >
          — Newsletter
        </span>
        <h3
          className="font-black tracking-tight mb-3"
          style={{
            fontSize: 'clamp(1.8rem, 5vw, 3rem)',
            fontFamily: "'Space Grotesk', sans-serif",
            color: '#f0ece4',
          }}
        >
          Start Earning Smarter.
        </h3>
        <p
          className="text-sm leading-relaxed mb-8 max-w-xs"
          style={{ color: 'rgba(240,236,228,0.4)' }}
        >
          Drops, builder intel, and capital-market signals for the underdog entrepreneur. No spam.
        </p>

        {status === 'done' ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="py-4 px-8 border text-sm font-black tracking-tight"
            style={{
              borderColor: `${ACCENT}50`,
              color: ACCENT,
              fontFamily: "'Space Grotesk', sans-serif",
            }}
          >
            You&apos;re in. ✦ Check your inbox.
          </motion.div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="w-full flex flex-col sm:flex-row gap-3 max-w-sm"
          >
            <input
              type="email"
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="flex-1 bg-transparent px-4 py-3 text-sm focus:outline-none transition-colors duration-200 text-center sm:text-left"
              style={{
                border: '1px solid rgba(168,144,112,0.3)',
                color: '#f0ece4',
                fontFamily: "'Space Mono', monospace",
              }}
            />
            <button
              type="submit"
              disabled={status === 'loading'}
              className="px-6 py-3 font-black text-xs uppercase tracking-widest transition-all duration-200 whitespace-nowrap disabled:opacity-50"
              style={{
                background: ACCENT,
                color: '#0a0805',
                fontFamily: "'Space Grotesk', sans-serif",
              }}
            >
              {status === 'loading' ? '...' : 'Subscribe →'}
            </button>
          </form>
        )}

        {/* Footer bottom */}
        <div
          className="mt-20 pt-8 w-full flex flex-col sm:flex-row items-center justify-between gap-3 text-xs"
          style={{
            borderTop: '1px solid rgba(168,144,112,0.1)',
            color: 'rgba(168,144,112,0.3)',
            fontFamily: "'Space Mono', monospace",
          }}
        >
          <span>© {new Date().getFullYear()} Off Scr!pt. All rights reserved.</span>
          <span>Powered by Aurelian Labs</span>
        </div>
      </motion.div>
    </footer>
  );
}
