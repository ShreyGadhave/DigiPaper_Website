import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ContactModal } from '@/components/ContactModal';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { Providers } from '@/components/providers';
import { PageTransition } from '@/components/PageTransition';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL('https://digi-paper.vercel.app'),
  title: 'Digi Paper — Wholesale Paper Supplier Navi Mumbai',
  description: 'Digi Paper is a premium wholesale paper supplier in Navi Mumbai for copier paper, art card sheets, glossy sticker paper sheets, and matte sticker paper sheets.',
  openGraph: {
    title: 'Digi Paper — Wholesale Paper Supplier Navi Mumbai',
    description: 'Premium papers for every business need.',
    images: ['/logo.svg']
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          <Navbar />
          <PageTransition>{children}</PageTransition>
          <Footer />
          <ContactModal />
          <WhatsAppButton />
        </Providers>
      </body>
    </html>
  );
}