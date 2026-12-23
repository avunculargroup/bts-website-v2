import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { organizationGraph } from '@/lib/site';

// Fonts are kept in the repo (src/app/fonts) so builds never depend on
// reaching Google Fonts. Latin subsets, variable weights, SIL Open Font Licence.
const cormorant = localFont({
  src: [
    { path: './fonts/cormorant-garamond-latin.woff2', weight: '500 600', style: 'normal' },
    { path: './fonts/cormorant-garamond-italic-latin.woff2', weight: '500 600', style: 'italic' },
  ],
  variable: '--font-cormorant',
  display: 'swap',
  adjustFontFallback: 'Times New Roman',
});

const playfairDisplay = localFont({
  src: [{ path: './fonts/playfair-display-latin.woff2', weight: '400 700', style: 'normal' }],
  variable: '--font-playfair',
  display: 'swap',
  adjustFontFallback: 'Times New Roman',
});

const dmSans = localFont({
  src: [{ path: './fonts/dm-sans-latin.woff2', weight: '400 700', style: 'normal' }],
  variable: '--font-dm-sans',
  display: 'swap',
});

const jetbrainsMono = localFont({
  src: [{ path: './fonts/jetbrains-mono-latin.woff2', weight: '400 500', style: 'normal' }],
  variable: '--font-jetbrains',
  display: 'swap',
  // Only used for code in research articles, so not preloaded on every page.
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL('https://bitcointreasurysolutions.com.au'),
  title: {
    default: 'Corporate Bitcoin training and coaching | Bitcoin Treasury Solutions',
    template: '%s | Bitcoin Treasury Solutions'
  },
  description: 'In-house Bitcoin training and executive coaching for Australian companies, SMEs and accounting firms. Independent, tailored to each organisation, in person.',
  keywords: ['Corporate Bitcoin training', 'Bitcoin training Australia', 'Bitcoin executive coaching', 'Bitcoin training Melbourne', 'Bitcoin treasury policy', 'Bitcoin for accountants', 'Bitcoin for finance teams', 'Bitcoin self-custody for companies', 'Bitcoin governance'],
  authors: [{ name: 'Bitcoin Treasury Solutions', url: 'https://bitcointreasurysolutions.com.au' }],
  creator: 'Avuncular Group Pty Ltd',
  publisher: 'Bitcoin Treasury Solutions',
  applicationName: 'Bitcoin Treasury Solutions',
  category: 'Education',
  formatDetection: { telephone: false, address: false, email: false },
  classification: 'Business',
  openGraph: {
    type: 'website',
    locale: 'en_AU',
    url: 'https://bitcointreasurysolutions.com.au',
    siteName: 'Bitcoin Treasury Solutions',
    title: 'Corporate Bitcoin training and coaching | Bitcoin Treasury Solutions',
    description: 'In-house Bitcoin training and executive coaching for Australian companies, SMEs and accounting firms.',
    emails: ['enquiry@btreasury.com.au'],
    countryName: 'Australia',
    images: [
      {
        url: '/images/og/home.png',
        width: 1200,
        height: 630,
        alt: 'Bitcoin, explained in your boardroom.',
        type: 'image/png',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Corporate Bitcoin training and coaching | Bitcoin Treasury Solutions',
    description: 'In-house Bitcoin training and executive coaching for Australian companies, SMEs and accounting firms.',
    site: '@btreasuryau',
    creator: '@btreasuryau',
    images: ['/images/og/home.png'],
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
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon0.svg', type: 'image/svg+xml' },
    ],
    apple: { url: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
  },
  manifest: '/manifest.json',
  alternates: {
    canonical: '/',
    languages: {
      'en-AU': 'https://bitcointreasurysolutions.com.au',
    },
    // Plain-language summary for AI assistants (https://llmstxt.org)
    types: {
      'text/markdown': '/llms.txt',
    },
  },
};

export const viewport: Viewport = {
  themeColor: '#0d0d0e',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationSchema = organizationGraph();

  return (
    <html lang='en-AU' className={`${cormorant.variable} ${playfairDisplay.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}>
      <head>
        <link rel="preconnect" href="https://www.youtube.com" />
        <link rel="preconnect" href="https://img.youtube.com" />
        <link rel="preconnect" href="https://calendly.com" />
        <link rel="dns-prefetch" href="https://www.youtube.com" />
        <link rel="dns-prefetch" href="https://img.youtube.com" />
        <link rel="dns-prefetch" href="https://calendly.com" />
      </head>
      <body className='min-h-screen flex flex-col antialiased bg-background text-foreground'>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        <a 
          href="#main-content" 
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#0D0D0E] focus:text-[#F5D67A] focus:rounded-[2px] focus:font-semibold focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#C9A84C] focus:ring-offset-2"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main-content" className='flex-1' aria-label="Main content">{children}</main>
        <Footer />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
