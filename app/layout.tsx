import type { Metadata, Viewport } from 'next';
import './globals.css';

export const viewport: Viewport = {
  themeColor: '#090d16',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: {
    default: 'Electric Volt Bikes — High-Performance Electric Dirt Bikes & Motocross',
    template: '%s | Electric Volt Bikes',
  },
  description:
    'Discover premier high-performance electric dirt bikes from Sur-Ron, Talaria, Stark Varg, and KTM. Featuring ultra-responsive torque, swappable batteries, and nationwide crate delivery.',
  keywords: [
    'electric dirt bike',
    'dirt bikes',
    'dirt bikes for sale',
    'e dirt bike',
    'electric dirt bike for adults',
    'electric dirt bike for kids',
    'kids dirt bike',
    '50cc dirt bike',
    'cheap dirt bike motorcycles',
    'dirt bikes for sale near me',
    'dirt bikes that are electric',
    'e-bike dirt',
    'honda dirt bikes',
    'yamaha dirt bikes',
    'razor dirt bike',
    'electric motocross',
    'Sur-Ron Light Bee',
    'Talaria Sting R',
    'Stark Varg',
    'KTM Freeride E-XC',
  ],
  authors: [{ name: 'Electric Volt Bikes Team' }],
  creator: 'Electric Volt Bikes',
  metadataBase: new URL('https://volttrail.org'),
  openGraph: {
    title: 'Electric Volt Bikes — High-Performance Electric Dirt Bikes',
    description:
      'Premier electric dirt bikes from Sur-Ron, Talaria, Stark Varg, and KTM with instant PMSM torque and long-range swappable batteries.',
    url: 'https://volttrail.org',
    siteName: 'Electric Volt Bikes',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?q=80&w=1200&auto=format&fit=crop',
        width: 1200,
        height: 630,
        alt: 'Electric Volt Bikes Showcase',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Electric Volt Bikes — High-Performance Electric Dirt Bikes',
    description:
      'Premier electric dirt bikes from Sur-Ron, Talaria, Stark Varg, and KTM.',
    images: ['https://images.unsplash.com/photo-1558981806-ec527fa84c39?q=80&w=1200&auto=format&fit=crop'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    shortcut: '/icon.svg',
    apple: '/icon.svg',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth antialiased">
      <head>
        <link rel="icon" type="image/svg+xml" href="/icon.svg" />
        <link rel="apple-touch-icon" href="/icon.svg" />
      </head>
      <body className="min-h-screen bg-[#090d16] text-slate-100 selection:bg-lime-400 selection:text-slate-950 font-sans">
        {children}
      </body>
    </html>
  );
}

