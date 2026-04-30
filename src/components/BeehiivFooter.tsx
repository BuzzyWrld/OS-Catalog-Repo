'use client';

import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const ACCENT = '#A89070';

export default function BeehiivFooter() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-10%' });
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || status !== 'idle') return;
    setStatus('loading');

    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      setStatus(res.ok ? 'done' : 'error');
    } catch {
      setStatus('error');
    }
    setEmail('');
  };

  return (
    <footer
      ref={ref}
      className="relative z-10 py-24 px-5 flex flex-col items-center text-center w-full"
      style={{ borderTop: '1px solid rgba(168,144,112,0.12)' }}
    >
      <motion.div
        className="w-full max-w-xl flex flex-col items-center"
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        {/* Brand wordmark */}
        <p
          className="font-black tracking-tighter leading-none mb-2"
          style={{
            fontSize: 'clamp(3rem, 10vw, 8rem)',
            fontFamily: "'Space Grotesk', sans-serif",
            color: ACCENT,
          }}
        >
          Off Scr!pt
        </p>
        <p
          className="text-xs uppercase tracking-[0.4em] mb-16"
          style={{ color: 'rgba(168,144,112,0.38)', fontFamily: "'Space Mono', monospace" }}
        >
          Where the fall becomes the foundation.
        </p>

        {/* Newsletter block */}
        <span
          className="block text-xs uppercase tracking-[0.42em] mb-4"
          style={{ color: 'rgba(168,144,112,0.5)', fontFamily: "'Space Mono', monospace" }}
        >
          — Signal, not spam
        </span>
        <h3
          className="font-black tracking-tight mb-3"
          style={{
            fontSize: 'clamp(1.8rem, 5vw, 3.5rem)',
            fontFamily: "'Space Grotesk', sans-serif",
            color: '#f0ece4',
          }}
        >
          Start Earning Smarter.
        </h3>
        <p
          className="text-sm leading-relaxed mb-8 max-w-xs"
          style={{ color: 'rgba(240,236,228,0.38)' }}
        >
          Drops, builder intel, and capital-market signals for the underdog. No noise.
        </p>

        {status === 'done' ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            className="py-4 px-8 border font-black tracking-tight text-sm"
            style={{ borderColor: `rgba(168,144,112,0.4)`, color: ACCENT, fontFamily: "'Space Grotesk', sans-serif" }}
          >
            You&apos;re in. ✦ Check your inbox.
          </motion.div>
        ) : (
          <>
            <form onSubmit={handleSubmit} className="w-full flex flex-col sm:flex-row gap-3 max-w-sm">
              <input
                type="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="flex-1 bg-transparent px-4 py-3 text-sm focus:outline-none text-center sm:text-left transition-colors duration-200"
                style={{
                  border: '1px solid rgba(168,144,112,0.28)',
                  color: '#f0ece4',
                  fontFamily: "'Space Mono', monospace",
                }}
              />
              <button
                type="submit"
                disabled={status === 'loading'}
                className="px-6 py-3 font-black text-xs uppercase tracking-widest transition-all duration-200 disabled:opacity-50 whitespace-nowrap"
                style={{ background: ACCENT, color: '#0a0805', fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {status === 'loading' ? '...' : 'Subscribe →'}
              </button>
            </form>
            {status === 'error' && (
              <p className="mt-3 text-xs" style={{ color: '#e07070', fontFamily: "'Space Mono', monospace" }}>
                Something went wrong — try again.
              </p>
            )}
          </>
        )}

        {/* Bottom bar */}
        <div
          className="mt-20 pt-8 w-full flex flex-col sm:flex-row items-center justify-between gap-3 text-xs"
          style={{
            borderTop: '1px solid rgba(168,144,112,0.08)',
            color: 'rgba(168,144,112,0.28)',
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
