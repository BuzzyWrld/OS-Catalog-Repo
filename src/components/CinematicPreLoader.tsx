'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

// YouTube Video IDs
const PRELOADER_VIDEO_ID = '6BqqD1L9cmE';

// 15 real photo shoot campaign frames
const SHOOT_FRAMES = Array.from({ length: 15 }, (_, i) =>
  `/images/flicks/shoot_${String(i + 1).padStart(2, '0')}.jpeg`
);

type Phase = 'hook' | 'shatter' | 'zoom' | 'flick' | 'logo' | 'done';

interface Props { onComplete: () => void }

export default function CinematicPreLoader({ onComplete }: Props) {
  const [phase, setPhase] = useState<Phase>('hook');
  const [currentFrame, setCurrentFrame] = useState(0);
  const flickTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // ── Comic flip engine ────────────────────────────────────
  const runFlick = useCallback(() => {
    let idx = 0;
    const start = Date.now();
    const totalMs = 2000;

    const tick = () => {
      const elapsed = Date.now() - start;
      if (elapsed >= totalMs) { setPhase('logo'); return; }

      const progress = elapsed / totalMs;
      // Accelerate: 160ms → 55ms
      const delay = 160 - progress * 105;
      idx = (idx + 1) % SHOOT_FRAMES.length;
      setCurrentFrame(idx);
      flickTimerRef.current = setTimeout(tick, delay);
    };
    tick();
  }, []);

  // ── Tap handler ─────────────────────────────────────────
  const handleTap = useCallback(() => {
    if (phase !== 'hook') return;
    setPhase('shatter');

    // Shatter + zoom run together (~650ms), then flick
    setTimeout(() => {
      setPhase('zoom');
      setTimeout(() => {
        setPhase('flick');
        runFlick();
      }, 700);
    }, 50); // almost immediate so shatter and zoom are simultaneous
  }, [phase, runFlick]);

  const skip = useCallback(() => {
    if (flickTimerRef.current) clearTimeout(flickTimerRef.current);
    setPhase('done');
  }, []);

  useEffect(() => () => {
    if (flickTimerRef.current) clearTimeout(flickTimerRef.current);
  }, []);

  useEffect(() => {
    if (phase === 'logo') {
      const t = setTimeout(() => setPhase('done'), 1400);
      return () => clearTimeout(t);
    }
    if (phase === 'done') {
      const t = setTimeout(onComplete, 450);
      return () => clearTimeout(t);
    }
  }, [phase, onComplete]);

  // ── YouTube embed URL ───────────────────────────────────
  const ytSrc = `https://www.youtube-nocookie.com/embed/${PRELOADER_VIDEO_ID}?autoplay=1&mute=1&controls=0&showinfo=0&rel=0&loop=1&playsinline=1&playlist=${PRELOADER_VIDEO_ID}&modestbranding=1&iv_load_policy=3&disablekb=1&fs=0&start=0`;

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <motion.div
          className="fixed inset-0 z-50 overflow-hidden"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >

          {/* ── HOOK + SHATTER ───────────────────────── */}
          {(phase === 'hook' || phase === 'shatter') && (
            <div
              className={`relative w-full h-full flex items-center justify-center cursor-pointer select-none overflow-hidden${phase === 'shatter' ? ' shatter-active' : ''}`}
              onClick={handleTap}
            >
              {/* YouTube video background */}
              <div className="absolute inset-0 bg-black">
                <iframe
                  ref={iframeRef}
                  src={ytSrc}
                  allow="autoplay; encrypted-media"
                  allowFullScreen={false}
                  className="absolute w-[300%] h-[300%] -left-[100%] -top-[100%]"
                  style={{ border: 0, pointerEvents: 'none' }}
                  title="background"
                />
              </div>

              {/* Dark overlay so text reads clearly */}
              <div className="absolute inset-0 bg-black/55" />

              {/* Shatter glass pieces — overlay on video */}
              <div className="absolute inset-0">
                <div className="shatter-piece shatter-piece-1" style={{ background: 'rgba(255,255,255,0.88)' }} />
                <div className="shatter-piece shatter-piece-2" style={{ background: 'rgba(255,255,255,0.88)' }} />
                <div className="shatter-piece shatter-piece-3" style={{ background: 'rgba(255,255,255,0.88)' }} />
                <div className="shatter-piece shatter-piece-4" style={{ background: 'rgba(255,255,255,0.88)' }} />
                <div className="shatter-piece shatter-piece-5" style={{ background: 'rgba(255,255,255,0.88)' }} />
                <div className="shatter-piece shatter-piece-6" style={{ background: 'rgba(255,255,255,0.88)' }} />
              </div>

              {/* Hook text */}
              {phase === 'hook' && (
                <motion.div
                  className="relative z-10 text-center px-6"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                >
                  <p
                    className="font-black tracking-tighter leading-none mb-5"
                    style={{
                      fontSize: 'clamp(2.5rem, 9vw, 8rem)',
                      fontFamily: "'Space Grotesk', sans-serif",
                      color: '#f0ece4',
                      textShadow: '0 0 60px rgba(0,0,0,0.8)',
                    }}
                  >
                    Break The Scr!pt.
                  </p>
                  <p
                    className="text-sm uppercase tracking-[0.38em]"
                    style={{ color: '#A89070', fontFamily: "'Space Mono', monospace" }}
                  >
                    Tap to execute.
                  </p>
                </motion.div>
              )}
            </div>
          )}

          {/* ── ZOOM — scale through the shattered glass ── */}
          {phase === 'zoom' && (
            <motion.div
              className="fixed inset-0 overflow-hidden"
              initial={{ scale: 1, opacity: 1 }}
              animate={{ scale: 9, opacity: 0 }}
              transition={{ duration: 0.65, ease: [0.55, 0, 1, 0.45] }}
            >
              <div className="absolute inset-0 bg-black">
                <iframe
                  src={ytSrc}
                  allow="autoplay; encrypted-media"
                  className="absolute w-[300%] h-[300%] -left-[100%] -top-[100%]"
                  style={{ border: 0, pointerEvents: 'none' }}
                  title="background-zoom"
                />
              </div>
              <div className="absolute inset-0 bg-black/40" />
            </motion.div>
          )}

          {/* ── FLICK — campaign shoot rapid fire ─────── */}
          {phase === 'flick' && (
            <div className="relative w-full h-full bg-black overflow-hidden">
              <motion.div
                key={currentFrame}
                className="absolute inset-0"
                initial={{ opacity: 0.75, scaleX: 0.92 }}
                animate={{ opacity: 1, scaleX: 1 }}
                transition={{ duration: 0.07 }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={SHOOT_FRAMES[currentFrame]}
                  alt=""
                  className="w-full h-full object-cover"
                  style={{ filter: 'contrast(1.08) saturate(0.9)' }}
                />
              </motion.div>

              {/* Frame counter — comic aesthetic */}
              <div
                className="absolute bottom-5 left-5 z-10 text-xs uppercase tracking-widest opacity-50"
                style={{ color: '#A89070', fontFamily: "'Space Mono', monospace" }}
              >
                {String(currentFrame + 1).padStart(2, '0')} / {SHOOT_FRAMES.length}
              </div>

              <button
                onClick={skip}
                className="absolute top-5 right-5 z-20 px-4 py-2 text-xs uppercase tracking-widest border transition-all duration-200"
                style={{
                  color: '#A89070',
                  borderColor: 'rgba(168,144,112,0.35)',
                  fontFamily: "'Space Mono', monospace",
                  background: 'rgba(0,0,0,0.4)',
                }}
              >
                Skip →
              </button>
            </div>
          )}

          {/* ── LOGO ─────────────────────────────────── */}
          {phase === 'logo' && (
            <motion.div
              className="fixed inset-0 bg-black flex items-center justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.25 }}
            >
              {/* Subtle video behind logo */}
              <div className="absolute inset-0 opacity-20">
                <iframe
                  src={ytSrc}
                  allow="autoplay; encrypted-media"
                  className="absolute w-[300%] h-[300%] -left-[100%] -top-[100%]"
                  style={{ border: 0, pointerEvents: 'none' }}
                  title="background-logo"
                />
              </div>
              <div className="absolute inset-0 bg-black/60" />

              <motion.div
                className="relative z-10 text-center"
                initial={{ scale: 0.85, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                <p
                  className="font-black tracking-tighter leading-none"
                  style={{
                    fontSize: 'clamp(4rem, 14vw, 12rem)',
                    fontFamily: "'Space Grotesk', sans-serif",
                    color: '#A89070',
                    textShadow: '0 0 80px rgba(168,144,112,0.35)',
                  }}
                >
                  Off Scr!pt
                </p>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="mt-3 text-xs uppercase tracking-[0.45em]"
                  style={{ color: 'rgba(168,144,112,0.5)', fontFamily: "'Space Mono', monospace" }}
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
