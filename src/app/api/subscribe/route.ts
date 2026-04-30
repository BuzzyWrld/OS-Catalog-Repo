import { NextRequest, NextResponse } from 'next/server';

/**
 * POST /api/subscribe
 * Proxies to Beehiiv v2 subscriptions API server-side,
 * keeping the API key out of the client bundle.
 */
export async function POST(req: NextRequest) {
  const { email } = await req.json();

  if (!email || typeof email !== 'string' || !email.includes('@')) {
    return NextResponse.json({ error: 'Invalid email' }, { status: 400 });
  }

  const publicationId = process.env.BEEHIIV_PUBLICATION_ID;
  const apiKey = process.env.BEEHIIV_API_KEY;

  if (!publicationId || !apiKey) {
    return NextResponse.json({ error: 'Newsletter not configured' }, { status: 500 });
  }

  const res = await fetch(
    `https://api.beehiiv.com/v2/publications/${publicationId}/subscriptions`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        email,
        reactivate_existing: false,
        send_welcome_email: true,
        utm_source: 'offscript-site',
        utm_medium: 'footer-form',
      }),
    }
  );

  if (!res.ok) {
    const body = await res.text();
    console.error('Beehiiv error:', body);
    return NextResponse.json({ error: 'Subscription failed' }, { status: 502 });
  }

  return NextResponse.json({ success: true });
}
