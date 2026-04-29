import type { Metadata } from 'next';
import { Space_Grotesk, Space_Mono } from 'next/font/google';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  display: 'swap',
});

const spaceMono = Space_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Off Scr!pt — Drop 001',
  description: 'Be New. Be Different. Break The Scr!pt. Accessible armor for the underdog.',
  openGraph: {
    title: 'Off Scr!pt — Drop 001',
    description: 'Accessible armor for the underdog builder.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.className} h-full antialiased`}
    >
      <head>
        <style>{`
          :root {
            --font-mono: ${spaceMono.style.fontFamily}, 'Courier New', monospace;
          }
        `}</style>
      </head>
      <body className="min-h-full bg-black text-white">{children}</body>
    </html>
  );
}
