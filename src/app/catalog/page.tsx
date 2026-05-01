'use client';

import dynamic from 'next/dynamic';

const CatalogDeck = dynamic(() => import('./CatalogDeck'), { ssr: false });

export default function CatalogPage() {
  return (
    <main
      className="fixed inset-0 bg-black overflow-hidden flex items-center justify-center"
      aria-label="Off Scr!pt catalog — swipe to browse"
    >
      <CatalogDeck />
    </main>
  );
}
