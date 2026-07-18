import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';

// ── Product catalog (server-side, includes Stripe price IDs) ──────────────────
const PRICE_MAP: Record<string, string> = {
  'best-buds':       process.env.STRIPE_PRICE_BESTBUDS      ?? '',
  'lost-diver':      process.env.STRIPE_PRICE_LOSTDIVER     ?? '',
  'solar-flare':     process.env.STRIPE_PRICE_SOLARFLARE    ?? '',
  'great-eagle':     process.env.STRIPE_PRICE_GREATEAGLE    ?? '',
  'office-rebel-qz': process.env.STRIPE_PRICE_OFFICEREBELQZ ?? '',
};

// Lazy-init: instantiate inside handler so build-time static analysis
// doesn't crash when STRIPE_SECRET_KEY isn't present in the build env.
function getStripe(): Stripe {
  if (!process.env.STRIPE_SECRET_KEY) {
    throw new Error('STRIPE_SECRET_KEY not configured');
  }
  return new Stripe(process.env.STRIPE_SECRET_KEY, {
    apiVersion: '2026-04-22.dahlia',
  });
}

export async function POST(req: NextRequest) {
  if (!process.env.STRIPE_SECRET_KEY) {
    return NextResponse.json(
      { error: 'STRIPE_SECRET_KEY not configured' },
      { status: 500 }
    );
  }

  let productId: string;
  try {
    const body = await req.json() as { productId?: unknown };
    if (typeof body.productId !== 'string' || !body.productId) {
      return NextResponse.json({ error: 'productId is required' }, { status: 400 });
    }
    productId = body.productId;
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }

  const priceId = PRICE_MAP[productId];
  if (!priceId) {
    return NextResponse.json(
      { error: `Unknown product: ${productId}` },
      { status: 400 }
    );
  }

  const origin = req.headers.get('origin') ?? process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';

  try {
    const stripe = getStripe();
    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: `${origin}/catalog/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url:  `${origin}/catalog`,
      metadata: { productId },
      // Collect shipping for Tapstitch fulfillment
      shipping_address_collection: {
        allowed_countries: ['US', 'CA', 'GB', 'AU'],
      },
      phone_number_collection: { enabled: false },
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Stripe error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
