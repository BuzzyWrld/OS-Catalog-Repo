'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const ACCENT = '#A89070';

const PRODUCTS = [
  {
    id: 'quarterzip',
    name: 'Office Rebel',
    type: 'Quarterzip',
    price: '$65',
    image: '/images/products/quarterzip.png',
    tag: 'STRUCTURED',
    desc: 'Built for the ones who showed up in the suit and then burned it. Half zipper, full identity.',
  },
  {
    id: 'hoodie',
    name: 'Sunfaded',
    type: 'Hoodie',
    price: '$60',
    image: '/images/products/hoodie.png',
    tag: 'SIGNATURE',
    desc: 'You wore this the night you watched the sun disappear behind the towers and decided the grind was the only god left. Every wash takes a little more. So do you. That\'s the point.',
    featured: true,
  },
  {
    id: 'polo',
    name: 'Skull Icon',
    type: 'Polo',
    price: '$45',
    image: '/images/products/polo.png',
    tag: 'WARNING',
    desc: 'Nostalgia is a weapon. This is the reminder: the version of you that played it safe is already dead. Wear the skull. Move different.',
  },
];

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15, delayChildren: 0.05 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: 'easeOut' as const } },
};

export default function ShopShowcase() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-8%' });

  return (
    <section
      ref={ref}
      id="shop"
      className="relative z-10 min-h-screen py-28 px-5 flex flex-col items-center"
    >
      {/* Section label */}
      <motion.div
        className="text-center mb-20"
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
      >
        <span
          className="block text-xs uppercase tracking-[0.45em] mb-5"
          style={{ color: 'rgba(168,144,112,0.6)', fontFamily: "'Space Mono', monospace" }}
        >
          — Drop 001
        </span>
        <h2
          className="font-black tracking-tighter leading-none"
          style={{
            fontSize: 'clamp(3.5rem, 9vw, 9rem)',
            fontFamily: "'Space Grotesk', sans-serif",
            color: '#f0ece4',
          }}
        >
          The Collection.
        </h2>
        <p
          className="mt-4 max-w-sm mx-auto text-sm leading-relaxed"
          style={{ color: 'rgba(240,236,228,0.45)' }}
        >
          Accessible armor for the underdog builder.
        </p>
      </motion.div>

      {/* Product grid */}
      <motion.div
        className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
        variants={containerVariants}
        initial="hidden"
        animate={inView ? 'show' : 'hidden'}
      >
        {PRODUCTS.map((product) => (
          <motion.div
            key={product.id}
            className="group relative flex flex-col"
            variants={cardVariants}
          >
            {/* Image block */}
            <div
              className="relative overflow-hidden"
              style={{
                aspectRatio: '3/4',
                background: 'rgba(20,16,12,0.6)',
                border: product.featured
                  ? `1px solid ${ACCENT}40`
                  : '1px solid rgba(255,255,255,0.06)',
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={product.image}
                alt={`${product.name} ${product.type}`}
                className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />

              {/* Tag */}
              <span
                className="absolute top-3 left-3 z-10 text-[9px] tracking-[0.35em] uppercase px-2 py-1 border"
                style={{
                  color: ACCENT,
                  borderColor: `${ACCENT}50`,
                  background: 'rgba(0,0,0,0.55)',
                  fontFamily: "'Space Mono', monospace",
                }}
              >
                {product.tag}
              </span>

              {/* Featured glow */}
              {product.featured && (
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    boxShadow: `inset 0 0 40px rgba(168,144,112,0.12)`,
                  }}
                />
              )}
            </div>

            {/* Product info */}
            <div className="mt-5 text-center flex flex-col items-center gap-3">
              <div>
                <p
                  className="font-black text-lg tracking-tight leading-tight"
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
                className="text-xs leading-relaxed max-w-[240px]"
                style={{ color: 'rgba(240,236,228,0.5)' }}
              >
                {product.desc}
              </p>

              <div className="flex items-center gap-4 mt-1">
                <span
                  className="font-black text-xl"
                  style={{ color: ACCENT, fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {product.price}
                </span>
                <motion.button
                  className="text-xs uppercase tracking-widest px-5 py-2 border transition-all duration-250"
                  style={{
                    color: '#f0ece4',
                    borderColor: 'rgba(240,236,228,0.2)',
                    fontFamily: "'Space Mono', monospace",
                  }}
                  whileHover={{ borderColor: ACCENT, color: ACCENT }}
                  whileTap={{ scale: 0.95 }}
                >
                  Add to Cart
                </motion.button>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
