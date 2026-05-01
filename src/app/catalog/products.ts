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
    id: 'quarterzip',
    name: 'Office Rebel',
    type: 'Quarterzip',
    tag: 'STRUCTURED',
    desc: 'You showed up in the suit. You played the game. Then you realized the game was rigged and walked out anyway. Built for the builder who wore the uniform and burned it.',
    image: '/images/products/quarterzip.png',
    gallery: [
      '/images/flicks/shoot_01.jpeg',
      '/images/flicks/shoot_03.jpeg',
      '/images/flicks/shoot_05.jpeg',
    ],
    stripePriceId: process.env.NEXT_PUBLIC_PRICE_QUARTERZIP ?? '',
    tapstitchSku: 'OS-QZ-001',
  },
  {
    id: 'hoodie',
    name: 'The Burnout',
    type: 'Sunfaded Hoodie',
    tag: 'SIGNATURE',
    desc: "You wore this the night you watched the sun go down behind the towers and decided the grind was the only god left. Every wash fades it a little more. So do you. That's the point.",
    image: '/images/products/hoodie.png',
    gallery: [
      '/images/flicks/shoot_06.jpeg',
      '/images/flicks/shoot_08.jpeg',
      '/images/flicks/shoot_10.jpeg',
    ],
    stripePriceId: process.env.NEXT_PUBLIC_PRICE_HOODIE ?? '',
    tapstitchSku: 'OS-HD-001',
  },
  {
    id: 'polo',
    name: 'The Hazard',
    type: 'Striped Polo',
    tag: 'WARNING',
    desc: "Caution tape for the ones who kept moving after the collapse. Nostalgia is a weapon. This is the reminder: the version of you that played it safe is already dead.",
    image: '/images/products/polo.png',
    gallery: [
      '/images/flicks/shoot_11.jpeg',
      '/images/flicks/shoot_13.jpeg',
      '/images/flicks/shoot_15.jpeg',
    ],
    stripePriceId: process.env.NEXT_PUBLIC_PRICE_POLO ?? '',
    tapstitchSku: 'OS-PL-001',
  },
];
