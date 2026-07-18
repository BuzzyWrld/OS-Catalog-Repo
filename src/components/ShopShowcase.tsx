'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const ACCENT = '#A89070';

/**
 * Art-First Gallery — NO PRICES displayed.
 * Prices surface only at checkout to maintain mystique.
 */
const PIECES = [
  {
    id: 'best-buds',
    name: 'OS! Best-Buds Tee',
    type: 'Tee',
    image: '/images/products/best-buds-front.jpg',
    tag: 'NEW DROP',
    desc: 'Two monsters, one script. For the ones who never went it alone.',
  },
  {
    id: 'lost-diver',
    name: 'OS! Lost Diver Tee',
    type: 'Tee',
    image: '/images/products/lost-diver-front.jpg',
    tag: 'NEW DROP',
    desc: 'Be not afraid. Sink to the bottom and find out you can breathe down there too.',
  },
  {
    id: 'solar-flare',
    name: 'OS! Solar Flare Tee',
    type: 'Tee',
    image: '/images/products/solar-flare-front.jpg',
    tag: 'NEW DROP',
    desc: 'The eye that never blinks. Some things burn brighter the closer you get.',
  },
  {
    id: 'great-eagle',
    name: 'OS! Great-Eagle Tee',
    type: 'Tee',
    image: '/images/products/great-eagle-front.jpg',
    tag: 'NEW DROP',
    desc: 'Be not afraid. Some of us were built to fly through the storm, not around it.',
    featured: true,
  },
  {
    id: 'office-rebel-qz',
    name: 'OS! Office Rebel Quarter-Zip',
    type: 'Quarterzip',
    image: '/images/products/office-rebel-qz-front.jpg',
    tag: 'NEW DROP',
    desc: 'Be not afraid. You showed up in the suit, played the game, then walked out anyway.',
  },
];

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.14, delayChildren: 0.05 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 48 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' as const } },
};

export default function ShopShowcase() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-8%' });

  return (
    <section ref={ref} id="shop" className="relative z-10 py-28 px-5 flex flex-col items-center w-full">

      {/* Section header — centered */}
      <motion.div
        className="text-center mb-20 w-full"
        initial={{ opacity: 0, y: 28 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.75 }}
      >
        <span
          className="block text-xs uppercase tracking-[0.45em] mb-5"
          style={{ color: 'rgba(168,144,112,0.55)', fontFamily: "'Space Mono', monospace" }}
        >
          — Drop 001
        </span>
        <h2
          className="font-black tracking-tighter leading-none"
          style={{
            fontSize: 'clamp(3.5rem, 10vw, 10rem)',
            fontFamily: "'Space Grotesk', sans-serif",
            color: '#f0ece4',
          }}
        >
          The Collection.
        </h2>
        <p
          className="mt-5 max-w-sm mx-auto text-sm leading-relaxed"
          style={{ color: 'rgba(240,236,228,0.4)' }}
        >
          We do not sell commodities. We sell art and resilience.
        </p>
      </motion.div>

      {/* Product gallery — art first, no prices */}
      <motion.div
        className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10"
        variants={containerVariants}
        initial="hidden"
        animate={inView ? 'show' : 'hidden'}
      >
        {PIECES.map((piece) => (
          <motion.article
            key={piece.id}
            className="group flex flex-col items-center"
            variants={cardVariants}
          >
            {/* Image — gallery frame */}
            <div
              className="relative w-full overflow-hidden"
              style={{
                aspectRatio: '3/4',
                background: 'rgba(12,9,6,0.7)',
                border: piece.featured
                  ? `1px solid rgba(168,144,112,0.35)`
                  : '1px solid rgba(255,255,255,0.07)',
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={piece.image}
                alt={`${piece.name} — ${piece.type}`}
                className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.05]"
              />

              {/* Tag */}
              <span
                className="absolute top-3 left-3 z-10 text-[9px] tracking-[0.38em] uppercase px-2 py-1"
                style={{
                  color: ACCENT,
                  border: `1px solid rgba(168,144,112,0.4)`,
                  background: 'rgba(0,0,0,0.6)',
                  fontFamily: "'Space Mono', monospace",
                }}
              >
                {piece.tag}
              </span>

              {/* Featured glow */}
              {piece.featured && (
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{ boxShadow: 'inset 0 0 50px rgba(168,144,112,0.1)' }}
                />
              )}
            </div>

            {/* Art-first info — name + description only, NO price */}
            <div className="mt-5 text-center flex flex-col items-center gap-3 w-full">
              <div>
                <p
                  className="font-black text-xl tracking-tight leading-tight"
                  style={{ color: '#f0ece4', fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {piece.name}
                </p>
                <p
                  className="text-xs uppercase tracking-widest mt-1"
                  style={{ color: 'rgba(240,236,228,0.3)' }}
                >
                  {piece.type}
                </p>
              </div>

              <p
                className="text-xs leading-relaxed max-w-[260px]"
                style={{ color: 'rgba(240,236,228,0.45)' }}
              >
                {piece.desc}
              </p>

              {/* CTA — routes to swipeable catalog, no price shown here */}
              <motion.a
                href={`/catalog`}
                className="mt-2 px-7 py-2.5 text-xs uppercase tracking-widest border transition-all duration-300 text-center"
                style={{
                  color: ACCENT,
                  borderColor: 'rgba(168,144,112,0.3)',
                  fontFamily: "'Space Mono', monospace",
                  background: 'rgba(168,144,112,0.06)',
                  display: 'inline-block',
                  textDecoration: 'none',
                }}
                whileHover={{ borderColor: ACCENT, background: 'rgba(168,144,112,0.12)' }}
                whileTap={{ scale: 0.95 }}
              >
                Claim It →
              </motion.a>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}
