'use client';

import { useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import CatalogCard from './CatalogCard';
import { PRODUCTS } from './products';

const ACCENT = '#A89070';

export default function CatalogDeck() {
  // Active stack — start with all products, top = index 0
  const [stack, setStack] = useState(PRODUCTS.map((p) => p.id));
  const [dismissed, setDismissed] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleDismiss = useCallback((_direction: 'left' | 'right') => {
    setStack((prev) => {
      if (prev.length === 0) return prev;
      const [top, ...rest] = prev;
      setDismissed((d) => [...d, top]);
      return rest;
    });
  }, []);

  const handleClaim = useCallback(async (productId: string) => {
    setError(null);
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId }),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error ?? `HTTP ${res.status}`);
      }

      const { url } = await res.json() as { url: string };
      window.location.href = url;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    }
  }, []);

  const resetDeck = useCallback(() => {
    setStack(PRODUCTS.map((p) => p.id));
    setDismissed([]);
  }, []);

  const orderedProducts = stack
    .map((id) => PRODUCTS.find((p) => p.id === id)!)
    .filter(Boolean);

  return (
    <div className="relative w-full max-w-sm mx-auto h-full flex flex-col items-center justify-center px-4">

      {/* Back nav */}
      <div className="absolute top-5 left-5 z-30">
        <a
          href="/"
          className="text-[10px] uppercase tracking-widest"
          style={{ color: 'rgba(168,144,112,0.5)', fontFamily: 'var(--font-mono)' }}
        >
          ← Back
        </a>
      </div>

      {/* Header */}
      <div className="absolute top-5 left-0 right-0 text-center z-20 pointer-events-none">
        <p
          className="text-[10px] uppercase tracking-[0.45em]"
          style={{ color: 'rgba(168,144,112,0.4)', fontFamily: 'var(--font-mono)' }}
        >
          Drop 001 — {stack.length} of {PRODUCTS.length} remaining
        </p>
      </div>

      {/* Error toast */}
      <AnimatePresence>
        {error && (
          <motion.div
            className="absolute top-14 left-0 right-0 mx-4 z-50 px-4 py-3 text-xs text-center"
            style={{
              background: 'rgba(80,0,0,0.85)',
              border: '1px solid rgba(255,80,80,0.3)',
              color: '#ff8888',
              fontFamily: 'var(--font-mono)',
            }}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            {error} — check console
          </motion.div>
        )}
      </AnimatePresence>

      {/* Card stack */}
      <AnimatePresence>
        {orderedProducts.length > 0 ? (
          <div className="relative w-full flex items-center justify-center" style={{ height: 'min(85svh, 640px)' }}>
            {orderedProducts
              .slice()
              .reverse() // render bottom of stack first so top renders on top
              .map((product, reverseIdx) => {
                const idx = orderedProducts.length - 1 - reverseIdx;
                return (
                  <CatalogCard
                    key={product.id}
                    product={product}
                    index={idx}
                    total={orderedProducts.length}
                    onDismiss={handleDismiss}
                    onClaim={handleClaim}
                  />
                );
              })}
          </div>
        ) : (
          /* Empty state — all dismissed */
          <motion.div
            className="text-center flex flex-col items-center gap-6 px-6"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <p
              className="font-black tracking-tighter leading-none"
              style={{
                fontSize: 'clamp(3rem, 10vw, 5rem)',
                fontFamily: "'Space Grotesk', sans-serif",
                color: '#f0ece4',
              }}
            >
              That's the drop.
            </p>
            <p
              className="text-sm max-w-xs"
              style={{ color: 'rgba(240,236,228,0.4)' }}
            >
              You've seen every piece. The ones that stayed with you — those are yours.
            </p>
            <motion.button
              className="px-8 py-3 text-xs uppercase tracking-widest border"
              style={{
                color: ACCENT,
                borderColor: 'rgba(168,144,112,0.35)',
                fontFamily: 'var(--font-mono)',
                background: 'rgba(168,144,112,0.07)',
              }}
              whileHover={{ borderColor: ACCENT, background: 'rgba(168,144,112,0.14)' }}
              whileTap={{ scale: 0.95 }}
              onClick={resetDeck}
            >
              See them again →
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
