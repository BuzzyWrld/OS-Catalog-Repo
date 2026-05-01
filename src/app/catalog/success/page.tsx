'use client';

import { motion } from 'framer-motion';

export default function CheckoutSuccess() {
  return (
    <main className="fixed inset-0 bg-black flex items-center justify-center text-center px-6">
      <motion.div
        className="flex flex-col items-center gap-6 max-w-sm"
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <p
          className="font-black tracking-tighter leading-none"
          style={{
            fontSize: 'clamp(3rem, 10vw, 6rem)',
            fontFamily: "'Space Grotesk', sans-serif",
            color: '#A89070',
          }}
        >
          Secured.
        </p>
        <p
          className="text-sm leading-relaxed"
          style={{ color: 'rgba(240,236,228,0.45)' }}
        >
          Your piece is in the pipeline. Off Scr!pt will handle the rest.
          Confirmation coming to your inbox.
        </p>
        <a
          href="/"
          className="px-8 py-3 text-xs uppercase tracking-widest border transition-all duration-300"
          style={{
            color: '#A89070',
            borderColor: 'rgba(168,144,112,0.35)',
            fontFamily: 'var(--font-mono)',
            background: 'rgba(168,144,112,0.07)',
          }}
        >
          Back to the drop →
        </a>
      </motion.div>
    </main>
  );
}
