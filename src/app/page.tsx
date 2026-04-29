'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import MarqueeTicker from '@/components/MarqueeTicker';
import HeroSection from '@/components/HeroSection';
import VillageSection from '@/components/VillageSection';
import FooterSection from '@/components/FooterSection';

// PreLoader uses framer-motion exit animations — must be client-only
const PreLoader = dynamic(() => import('@/components/PreLoader'), { ssr: false });

export default function Home() {
  const [preloaderDone, setPreloaderDone] = useState(false);

  return (
    <main className="bg-black min-h-screen">
      {!preloaderDone && (
        <PreLoader onComplete={() => setPreloaderDone(true)} />
      )}

      {/* Main content fades in after preloader exits */}
      <div
        style={{
          opacity: preloaderDone ? 1 : 0,
          transition: 'opacity 0.6s ease',
        }}
      >
        <MarqueeTicker />
        <HeroSection />
        <VillageSection />
        <FooterSection />
      </div>
    </main>
  );
}
