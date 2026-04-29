'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Image from 'next/image';

const DROP_ITEMS = [
  {
    id: 'zip-up',
    name: 'No More Fear',
    subtitle: 'Heavy Zip-Up',
    price: '$60',
    image: '/images/lookbook/IMG_5082.PNG',
    tag: 'ARMOR',
  },
  {
    id: 'black-tee',
    name: 'Rewrite',
    subtitle: 'Black Tee',
    price: '$45',
    image: '/images/lookbook/IMG_5371.PNG',
    tag: 'STATEMENT',
  },
  {
    id: 'white-tee',
    name: 'Nostalgia',
    subtitle: 'White Tee',
    price: '$45',
    image: '/images/lookbook/IMG_5374.PNG',
    tag: 'ROOTS',
  },
];

const staggerContainer = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const itemReveal = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: 'easeOut' as const },
  },
};

export default function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-10%' });

  return (
    <section
      ref={ref}
      id="drop"
      className="relative min-h-screen bg-black py-24 px-6 md:px-12 lg:px-20"
    >
      <div className="noise-overlay" />

      {/* Section header */}
      <motion.div
        className="mb-16 max-w-4xl"
        initial={{ opacity: 0, x: -30 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.7 }}
      >
        <span
          className="block text-white/30 uppercase tracking-[0.4em] text-xs mb-4"
          style={{ fontFamily: "'Space Mono', monospace" }}
        >
          — Drop 001
        </span>
        <h2
          className="text-white font-black leading-none tracking-tighter"
          style={{ fontSize: 'clamp(3rem, 8vw, 8rem)', fontFamily: "'Space Grotesk', sans-serif" }}
        >
          The Collection.
        </h2>
        <p className="mt-4 text-white/50 text-base max-w-md leading-relaxed">
          Built for the ones who refused to quit. Accessible armor for the underdog.
        </p>
      </motion.div>

      {/* Product grid */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-10"
        variants={staggerContainer}
        initial="hidden"
        animate={inView ? 'show' : 'hidden'}
      >
        {DROP_ITEMS.map((item, i) => (
          <motion.div
            key={item.id}
            className="product-card group"
            variants={itemReveal}
          >
            {/* Image container */}
            <div
              className="relative overflow-hidden bg-zinc-950"
              style={{ aspectRatio: '3/4' }}
            >
              <Image
                src={item.image}
                alt={`${item.name} — ${item.subtitle}`}
                fill
                className="object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              {/* Corner tag */}
              <span
                className="absolute top-4 left-4 z-10 text-[10px] tracking-[0.3em] uppercase text-white/60 border border-white/20 px-2 py-1"
                style={{ fontFamily: "'Space Mono', monospace" }}
              >
                {item.tag}
              </span>
              {/* Price badge */}
              <motion.span
                className="absolute bottom-4 right-4 z-10 text-white font-black text-xl"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                initial={{ opacity: 0, y: 8 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
              >
                {item.price}
              </motion.span>
            </div>

            {/* Product info */}
            <div className="mt-4 flex items-end justify-between">
              <div>
                <p
                  className="text-white font-black text-lg leading-tight tracking-tight"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {item.name}
                </p>
                <p className="text-white/40 text-sm mt-0.5 uppercase tracking-widest text-xs">
                  {item.subtitle}
                </p>
              </div>
              <motion.button
                className="text-white border border-white/20 px-4 py-2 text-xs uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300"
                style={{ fontFamily: "'Space Mono', monospace" }}
                whileTap={{ scale: 0.96 }}
              >
                Add
              </motion.button>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Bottom CTA */}
      <motion.div
        className="mt-16 text-center"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 0.8, duration: 0.6 }}
      >
        <p className="text-white/20 text-xs uppercase tracking-[0.4em]" style={{ fontFamily: "'Space Mono', monospace" }}>
          Free shipping on orders over $100 · Limited run
        </p>
      </motion.div>
    </section>
  );
}
