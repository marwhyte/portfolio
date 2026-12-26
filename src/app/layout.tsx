import type { Metadata } from 'next';
import { Archivo } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';
import { ReactNode } from 'react';
import Header from './components/header';
import Footer from './components/footer';

const archivo = Archivo({
  subsets: ['latin', 'latin-ext', 'vietnamese'],
  axes: ['wdth'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://marcowhyte.com'),
  title: { default: 'Marco Whyte', template: '%s · Marco Whyte' },
  description:
    'Staff software engineer at Zite. My work, and a globe you can travel through.',
  openGraph: {
    title: 'Marco Whyte',
    description:
      'Staff software engineer at Zite. My work, and a globe you can travel through.',
    url: '/',
    siteName: 'Marco Whyte',
    type: 'website',
  },
  twitter: { card: 'summary_large_image' },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang='en' suppressHydrationWarning>
      <body className={archivo.className}>
        <Providers>
          <Header />
          <main>{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
