'use client';

import { useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useTransform,
  AnimatePresence,
} from 'framer-motion';
import type { Product } from './products';

const ACCENT = '#A89070';
const SWIPE_THRESHOLD = 120; // px — how far to drag before dismiss

interface Props {
  product: Product;
  index: number;       // stack depth (0 = top card)
  total: number;
  onDismiss: (direction: 'left' | 'right') => void;
  onClaim: (productId: string) => Promise<void>;
}

export default function CatalogCard({ product, index, total, onDismiss, onClaim }: Props) {
  const [claiming, setClaiming] = useState(false);
  const [galleryIdx, setGalleryIdx] = useState(0);
  const isDragging = useRef(false);

  // Motion values — never stored in React state (no re-renders during drag)
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateZ = useTransform(x, [-300, 300], [-18, 18]);
  const opacity  = useTransform(x, [-300, -150, 0, 150, 300], [0, 1, 1, 1, 0]);

  // Stack depth visual — cards behind are scaled down and shifted up
  const stackScale  = 1 - index * 0.04;
  const stackY      = index * -14;
  const stackOpacity = index > 2 ? 0 : 1 - index * 0.15;

  async function handleClaim(e: React.MouseEvent) {
    if (isDragging.current) return; // ignore tap after drag
    e.stopPropagation();
    setClaiming(true);
    try {
      await onClaim(product.id);
    } finally {
      setClaiming(false);
    }
  }

  function cycleGallery(e: React.MouseEvent) {
    if (isDragging.current) return;
    e.stopPropagation();
    setGalleryIdx((i) => (i + 1) % (product.gallery.length + 1));
  }

  const displayImage = galleryIdx === 0 ? product.image : product.gallery[galleryIdx - 1];

  return (
    <motion.article
      drag={index === 0 ? 'x' : false}
      dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
      dragElastic={0.85}
      style={{
        x: index === 0 ? x : 0,
        y: index === 0 ? y : stackY,
        rotateZ: index === 0 ? rotateZ : 0,
        opacity: index === 0 ? opacity : stackOpacity,
        scale: stackScale,
        position: 'absolute',
        width: '100%',
        maxWidth: '420px',
        zIndex: total - index,
      }}
      onDragStart={() => { isDragging.current = true; }}
      onDragEnd={(_, info) => {
        setTimeout(() => { isDragging.current = false; }, 50);
        if (info.offset.x > SWIPE_THRESHOLD) onDismiss('right');
        else if (info.offset.x < -SWIPE_THRESHOLD) onDismiss('left');
      }}
      className="cursor-grab active:cursor-grabbing select-none touch-none"
      aria-label={`${product.name} — ${product.type}`}
    >
      {/* ── Swipe direction hints ── */}
      {index === 0 && (
        <>
          <motion.div
            className="absolute top-8 left-6 z-20 px-3 py-1 text-xs uppercase tracking-widest border rotate-[-18deg]"
            style={{
              opacity: useTransform(x, [-100, -30], [1, 0]),
              color: '#ff4444',
              borderColor: '#ff4444',
              fontFamily: 'var(--font-mono)',
              background: 'rgba(0,0,0,0.6)',
            }}
          >
            Pass
          </motion.div>
          <motion.div
            className="absolute top-8 right-6 z-20 px-3 py-1 text-xs uppercase tracking-widest border rotate-[18deg]"
            style={{
              opacity: useTransform(x, [30, 100], [0, 1]),
              color: ACCENT,
              borderColor: ACCENT,
              fontFamily: 'var(--font-mono)',
              background: 'rgba(0,0,0,0.6)',
            }}
          >
            Want
          </motion.div>
        </>
      )}

      {/* ── Card shell ── */}
      <div
        className="relative w-full overflow-hidden flex flex-col"
        style={{
          height: 'min(85svh, 640px)',
          background: 'rgba(10,8,5,0.92)',
          border: `1px solid rgba(168,144,112,${index === 0 ? 0.35 : 0.12})`,
          backdropFilter: 'blur(8px)',
        }}
      >
        {/* Product image — tap to cycle gallery */}
        <button
          className="relative flex-1 overflow-hidden w-full bg-transparent border-0 p-0"
          onClick={cycleGallery}
          aria-label="Cycle gallery view"
        >
          <AnimatePresence mode="wait">
            <motion.img
              key={displayImage}
              src={displayImage}
              alt={`${product.name} view ${galleryIdx + 1}`}
              className="absolute inset-0 w-full h-full object-cover object-center"
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              draggable={false}
            />
          </AnimatePresence>

          {/* Gallery dot indicators */}
          <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5 z-10">
            {[product.image, ...product.gallery].map((_, i) => (
              <span
                key={i}
                className="block rounded-full transition-all duration-300"
                style={{
                  width: i === galleryIdx ? '16px' : '4px',
                  height: '4px',
                  background: i === galleryIdx ? ACCENT : 'rgba(255,255,255,0.3)',
                }}
              />
            ))}
          </div>

          {/* Tag badge */}
          <span
            className="absolute top-3 left-3 z-10 text-[9px] tracking-[0.38em] uppercase px-2 py-1"
            style={{
              color: ACCENT,
              border: `1px solid rgba(168,144,112,0.4)`,
              background: 'rgba(0,0,0,0.65)',
              fontFamily: 'var(--font-mono)',
            }}
          >
            {product.tag}
          </span>

          {/* Index indicator top-right */}
          <span
            className="absolute top-3 right-3 z-10 text-[9px] tracking-widest"
            style={{ color: 'rgba(168,144,112,0.5)', fontFamily: 'var(--font-mono)' }}
          >
            {String(product.gallery.length + 1 - galleryIdx).padStart(2, '0')} IMG
          </span>
        </button>

        {/* ── Info panel ── */}
        <div className="px-5 py-4 flex flex-col gap-3 flex-shrink-0">
          <div className="text-center">
            <p
              className="font-black text-2xl tracking-tight leading-tight"
              style={{ color: '#f0ece4', fontFamily: "'Space Grotesk', sans-serif" }}
            >
              {product.name}
            </p>
            <p
              className="text-xs uppercase tracking-widest mt-0.5"
              style={{ color: 'rgba(240,236,228,0.35)' }}
            >
              {product.type}
            </p>
          </div>

          <p
            className="text-xs leading-relaxed text-center max-w-[300px] mx-auto"
            style={{ color: 'rgba(240,236,228,0.45)' }}
          >
            {product.desc}
          </p>

          {/* CTA — no price visible here */}
          <motion.button
            className="w-full py-3 text-xs uppercase tracking-widest border transition-all duration-300 disabled:opacity-40"
            style={{
              color: ACCENT,
              borderColor: 'rgba(168,144,112,0.35)',
              fontFamily: 'var(--font-mono)',
              background: 'rgba(168,144,112,0.07)',
            }}
            whileHover={{ borderColor: ACCENT, background: 'rgba(168,144,112,0.14)' }}
            whileTap={{ scale: 0.97 }}
            onClick={handleClaim}
            disabled={claiming}
          >
            {claiming ? 'Opening checkout…' : 'Claim It →'}
          </motion.button>

          {/* Swipe hint — only on top card */}
          {index === 0 && (
            <p
              className="text-center text-[9px] uppercase tracking-widest pb-1"
              style={{ color: 'rgba(168,144,112,0.3)', fontFamily: 'var(--font-mono)' }}
            >
              ← Swipe to browse →
            </p>
          )}
        </div>
      </div>
    </motion.article>
  );
}
