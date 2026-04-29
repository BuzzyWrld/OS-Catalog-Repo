'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const FLICK_FRAMES = Array.from({ length: 14 }, (_, i) =>
  `/images/flicks/flick_${String(i + 1).padStart(2, '0')}${i < 12 ? '.png' : '.jpg'}`
);

// Frames 13 and 14 are .jpg
const flickSrc = (i: number) =>
  i < 12 ? `/images/flicks/flick_${String(i + 1).padStart(2, '0')}.png`
          : `/images/flicks/flick_${String(i + 1).padStart(2, '0')}.jpg`;

const FLICK_FRAMES_CORRECTED = Array.from({ length: 14 }, (_, i) => flickSrc(i));

type Phase = 'hook' | 'shatter' | 'reveal' | 'flick' | 'logo' | 'done';

interface PreLoaderProps {
  onComplete: () => void;
}

export default function PreLoader({ onComplete }: PreLoaderProps) {
  const [phase, setPhase] = useState<Phase>('hook');
  const [currentFlick, setCurrentFlick] = useState(0);
  const flickTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const flickStartRef = useRef(0);

  const runFlick = useCallback(() => {
    flickStartRef.current = Date.now();
    let idx = 0;

    const tick = () => {
      const elapsed = Date.now() - flickStartRef.current;
      const totalDuration = 1800; // 1.8s of flipping

      if (elapsed >= totalDuration) {
        setPhase('logo');
        return;
      }

      // Accelerate: start at 140ms, end at 60ms
      const progress = elapsed / totalDuration;
      const frameDuration = 140 - progress * 80;

      idx = (idx + 1) % FLICK_FRAMES_CORRECTED.length;
      setCurrentFlick(idx);
      flickTimerRef.current = setTimeout(tick, frameDuration);
    };

    tick();
  }, []);

  const handleTap = useCallback(() => {
    if (phase !== 'hook') return;
    setPhase('shatter');

    // Shatter plays 550ms, then reveal background
    setTimeout(() => {
      setPhase('reveal');

      // After 1.5s on reveal, start the comic flip
      setTimeout(() => {
        setPhase('flick');
        runFlick();
      }, 1500);
    }, 600);
  }, [phase, runFlick]);

  useEffect(() => {
    return () => {
      if (flickTimerRef.current) clearTimeout(flickTimerRef.current);
    };
  }, []);

  // Logo phase → done after 1.2s
  useEffect(() => {
    if (phase === 'logo') {
      const t = setTimeout(() => setPhase('done'), 1200);
      return () => clearTimeout(t);
    }
    if (phase === 'done') {
      const t = setTimeout(onComplete, 400);
      return () => clearTimeout(t);
    }
  }, [phase, onComplete]);

  const skipAll = useCallback(() => {
    if (flickTimerRef.current) clearTimeout(flickTimerRef.current);
    setPhase('done');
  }, []);

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <motion.div
          className="fixed inset-0 z-50 overflow-hidden"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* ─── HOOK: white screen ─────────────────── */}
          {(phase === 'hook' || phase === 'shatter') && (
            <div
              className={`relative w-full h-full bg-white flex items-center justify-center select-none cursor-pointer${phase === 'shatter' ? ' shatter-active' : ''}`}
              onClick={handleTap}
            >
              {/* Glass shatter pieces */}
              <div className="shatter-piece shatter-piece-1" />
              <div className="shatter-piece shatter-piece-2" />
              <div className="shatter-piece shatter-piece-3" />
              <div className="shatter-piece shatter-piece-4" />
              <div className="shatter-piece shatter-piece-5" />
              <div className="shatter-piece shatter-piece-6" />

              {phase === 'hook' && (
                <motion.div
                  className="relative z-10 text-center px-8"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.2 }}
                >
                  <p
                    className="font-black tracking-tighter leading-none mb-5 text-black"
                    style={{
                      fontSize: 'clamp(2.8rem, 9vw, 7rem)',
                      fontFamily: "'Space Grotesk', sans-serif",
                    }}
                  >
                    Break The Scr!pt.
                  </p>
                  <p
                    className="uppercase tracking-[0.35em] text-sm"
                    style={{ color: '#A89070', fontFamily: "'Space Mono', monospace" }}
                  >
                    Tap to execute.
                  </p>
                </motion.div>
              )}
            </div>
          )}

          {/* ─── REVEAL: WTC condensation text ──────── */}
          {phase === 'reveal' && (
            <motion.div
              className="relative w-full h-full flex items-center justify-center overflow-hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
            >
              {/* Background image with rain filter */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/bg/nyc.jpg"
                alt=""
                className="absolute inset-0 w-full h-full object-cover"
                style={{ filter: 'saturate(0.5) contrast(1.2) brightness(0.6)' }}
              />
              {/* Rain overlay */}
              <div className="absolute inset-0" style={{ background: 'rgba(20,15,30,0.55)' }} />

              {/* SVG condensation/wipe text effect */}
              <svg
                className="absolute inset-0 w-full h-full"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <defs>
                  <filter id="condense">
                    <feTurbulence type="turbulence" baseFrequency="0.015 0.08" numOctaves="3" seed="5" result="noise"/>
                    <feDisplacementMap in="SourceGraphic" in2="noise" scale="8" xChannelSelector="R" yChannelSelector="G"/>
                  </filter>
                </defs>
              </svg>

              {/* Condensation text — appears with wipe animation */}
              <div className="relative z-10 text-center px-8">
                <motion.div
                  initial={{ clipPath: 'inset(0 100% 0 0)' }}
                  animate={{ clipPath: 'inset(0 0% 0 0)' }}
                  transition={{ duration: 1.1, ease: 'easeOut', delay: 0.2 }}
                  style={{ filter: 'url(#condense)' }}
                >
                  <p
                    className="font-black tracking-tighter leading-tight select-none"
                    style={{
                      fontSize: 'clamp(3rem, 11vw, 9rem)',
                      fontFamily: "'Space Grotesk', sans-serif",
                      color: 'rgba(255,255,255,0.18)',
                      WebkitTextStroke: '1px rgba(255,255,255,0.55)',
                      textShadow: '0 0 30px rgba(168,144,112,0.4)',
                    }}
                  >
                    Break<br />The Script
                  </p>
                </motion.div>
              </div>
            </motion.div>
          )}

          {/* ─── FLICK: comic book rapid flip ────────── */}
          {phase === 'flick' && (
            <div className="relative w-full h-full bg-black overflow-hidden flex items-center justify-center">
              <motion.div
                key={currentFlick}
                className="absolute inset-0"
                initial={{ scaleX: 0.6, opacity: 0.7 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{ duration: 0.08 }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={FLICK_FRAMES_CORRECTED[currentFlick]}
                  alt=""
                  className="w-full h-full object-cover"
                  style={{ filter: 'contrast(1.1) saturate(0.85)' }}
                />
              </motion.div>

              {/* Page number — comic aesthetic */}
              <div
                className="absolute bottom-6 left-6 z-20 text-xs uppercase tracking-widest opacity-60"
                style={{ color: '#A89070', fontFamily: "'Space Mono', monospace" }}
              >
                {String(currentFlick + 1).padStart(2, '0')} / {FLICK_FRAMES_CORRECTED.length}
              </div>

              {/* Skip */}
              <button
                onClick={skipAll}
                className="absolute top-5 right-5 z-20 border px-4 py-2 text-xs uppercase tracking-widest transition-all duration-200"
                style={{
                  color: '#A89070',
                  borderColor: 'rgba(168,144,112,0.4)',
                  fontFamily: "'Space Mono', monospace",
                }}
              >
                Skip →
              </button>
            </div>
          )}

          {/* ─── LOGO: Off Scr!pt reveal ──────────────── */}
          {phase === 'logo' && (
            <motion.div
              className="relative w-full h-full bg-black flex items-center justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/bg/nyc.jpg"
                alt=""
                className="absolute inset-0 w-full h-full object-cover opacity-30"
                style={{ filter: 'saturate(0.3) contrast(1.3)' }}
              />
              <motion.div
                className="relative z-10 text-center"
                initial={{ scale: 0.88, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              >
                <p
                  className="font-black tracking-tighter leading-none"
                  style={{
                    fontSize: 'clamp(4.5rem, 15vw, 13rem)',
                    fontFamily: "'Space Grotesk', sans-serif",
                    color: '#A89070',
                    textShadow: '0 0 60px rgba(168,144,112,0.3)',
                  }}
                >
                  Off Scr!pt
                </p>
                <motion.p
                  className="mt-3 uppercase tracking-[0.4em] text-xs"
                  style={{ color: 'rgba(168,144,112,0.5)', fontFamily: "'Space Mono', monospace" }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                >
                  Where the fall becomes the foundation.
                </motion.p>
              </motion.div>
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
