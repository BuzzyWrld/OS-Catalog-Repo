export interface Product {
  id: string;
  name: string;
  type: string;
  tag: string;
  desc: string;
  /** Primary product image (catalog card hero) */
  image: string;
  /** Gallery strip — secondary shots shown on back of card */
  gallery: string[];
  /** Stripe price ID — populated in env, used only server-side */
  stripePriceId: string;
  /** Tapstitch SKU for fulfillment */
  tapstitchSku: string;
}

export const PRODUCTS: Product[] = [
  {
    id: 'best-buds',
    name: 'OS! Best-Buds Tee',
    type: 'Tee',
    tag: 'NEW DROP',
    desc: 'Two monsters, one script. For the ones who never went it alone.',
    image: '/images/products/best-buds-front.jpg',
    gallery: [],
    stripePriceId: process.env.NEXT_PUBLIC_PRICE_BESTBUDS ?? '',
    tapstitchSku: 'OS-BB-001',
  },
  {
    id: 'lost-diver',
    name: 'OS! Lost Diver Tee',
    type: 'Tee',
    tag: 'NEW DROP',
    desc: 'Be not afraid. Sink to the bottom and find out you can breathe down there too.',
    image: '/images/products/lost-diver-front.jpg',
    gallery: [],
    stripePriceId: process.env.NEXT_PUBLIC_PRICE_LOSTDIVER ?? '',
    tapstitchSku: 'OS-LD-001',
  },
  {
    id: 'solar-flare',
    name: 'OS! Solar Flare Tee',
    type: 'Tee',
    tag: 'NEW DROP',
    desc: 'The eye that never blinks. Some things burn brighter the closer you get.',
    image: '/images/products/solar-flare-front.jpg',
    gallery: [],
    stripePriceId: process.env.NEXT_PUBLIC_PRICE_SOLARFLARE ?? '',
    tapstitchSku: 'OS-SF-001',
  },
  {
    id: 'great-eagle',
    name: 'OS! Great-Eagle Tee',
    type: 'Tee',
    tag: 'NEW DROP',
    desc: 'Be not afraid. Some of us were built to fly through the storm, not around it.',
    image: '/images/products/great-eagle-front.jpg',
    gallery: [
      '/images/products/great-eagle-back.jpg',
    ],
    stripePriceId: process.env.NEXT_PUBLIC_PRICE_GREATEAGLE ?? '',
    tapstitchSku: 'OS-GE-001',
  },
  {
    id: 'office-rebel-qz',
    name: 'OS! Office Rebel Quarter-Zip',
    type: 'Quarterzip',
    tag: 'NEW DROP',
    desc: 'Be not afraid. You showed up in the suit, played the game, then walked out anyway.',
    image: '/images/products/office-rebel-qz-front.jpg',
    gallery: [],
    stripePriceId: process.env.NEXT_PUBLIC_PRICE_OFFICEREBELQZ ?? '',
    tapstitchSku: 'OS-ORQ-001',
  },
];
