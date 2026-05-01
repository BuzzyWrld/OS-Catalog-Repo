/**
 * Stripe webhook handler
 *
 * Listens for `checkout.session.completed` events and triggers
 * Tapstitch order creation for print-on-demand fulfillment.
 *
 * Register this URL in your Stripe dashboard:
 *   https://<your-domain>/api/webhooks/stripe
 *
 * Required env vars:
 *   STRIPE_WEBHOOK_SECRET   — from Stripe webhook dashboard
 *   TAPSTITCH_API_KEY       — from Tapstitch merchant account
 *   TAPSTITCH_API_URL       — e.g. https://api.tapstitch.com/v1
 */

import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';

function getStripe(): Stripe {
  if (!process.env.STRIPE_SECRET_KEY) {
    throw new Error('STRIPE_SECRET_KEY not configured');
  }
  return new Stripe(process.env.STRIPE_SECRET_KEY, {
    apiVersion: '2026-04-22.dahlia',
  });
}

// Tapstitch SKU map — mirrors products.ts server-side
const TAPSTITCH_SKU: Record<string, string> = {
  quarterzip: 'OS-QZ-001',
  hoodie:     'OS-HD-001',
  polo:       'OS-PL-001',
};

export async function POST(req: NextRequest) {
  const sig = req.headers.get('stripe-signature');
  if (!sig || !process.env.STRIPE_WEBHOOK_SECRET) {
    return NextResponse.json({ error: 'Missing signature or secret' }, { status: 400 });
  }

  let event: Stripe.Event;
  const rawBody = await req.text();
  const stripe = getStripe();

  try {
    event = stripe.webhooks.constructEvent(rawBody, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Webhook signature verification failed';
    return NextResponse.json({ error: msg }, { status: 400 });
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as Stripe.Checkout.Session;
    await fulfillWithTapstitch(session);
  }

  return NextResponse.json({ received: true });
}

// ── Tapstitch fulfillment ─────────────────────────────────────────────────────

interface TapstitchOrder {
  external_id: string;
  sku: string;
  quantity: number;
  shipping: {
    name:     string;
    address1: string;
    city:     string;
    state:    string;
    zip:      string;
    country:  string;
  };
}

async function fulfillWithTapstitch(session: Stripe.Checkout.Session): Promise<void> {
  const apiKey = process.env.TAPSTITCH_API_KEY;
  const apiUrl = process.env.TAPSTITCH_API_URL ?? 'https://api.tapstitch.com/v1';

  if (!apiKey) {
    // Log but don't crash — manual fulfillment fallback
    console.error('[Tapstitch] TAPSTITCH_API_KEY not set — manual fulfillment required', {
      sessionId: session.id,
      productId: session.metadata?.productId,
    });
    return;
  }

  const productId = session.metadata?.productId;
  const sku = productId ? TAPSTITCH_SKU[productId] : undefined;
  if (!sku) {
    console.error('[Tapstitch] Unknown productId in session metadata', { sessionId: session.id, productId });
    return;
  }

  const shippingDetails = session.collected_information?.shipping_details;
  const addr = shippingDetails?.address;
  if (!addr) {
    console.error('[Tapstitch] No shipping address — manual fulfillment required', { sessionId: session.id });
    return;
  }

  const order: TapstitchOrder = {
    external_id: session.id,
    sku,
    quantity: 1,
    shipping: {
      name:     shippingDetails?.name ?? session.customer_details?.name ?? 'Customer',
      address1: addr.line1 ?? '',
      city:     addr.city  ?? '',
      state:    addr.state ?? '',
      zip:      addr.postal_code ?? '',
      country:  addr.country ?? 'US',
    },
  };

  const res = await fetch(`${apiUrl}/orders`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(order),
  });

  if (!res.ok) {
    const body = await res.text();
    console.error('[Tapstitch] Order creation failed', { status: res.status, body, sessionId: session.id });
    return;
  }

  const result = await res.json();
  console.log('[Tapstitch] Order created', { tapstitchOrderId: result.id, sessionId: session.id });
}
