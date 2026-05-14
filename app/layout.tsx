import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Navigation } from '@/components/navigation';
import { Footer } from '@/components/footer';
import { Providers } from './providers';
import { Toaster } from 'sonner';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Tiny Cloud Nursery - A Safe Place for Little Learners | St. Peters, St.Kitts',
  description: 'Quality early childhood care and education for ages 0-2 years in St. Peters, St.Kitts. Nurturing environment, qualified staff, and play-based learning.',
  keywords: 'nursery, daycare, early childhood, St. Peters, St.Kitts, infant care, toddler care',
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
  },
  openGraph: {
    title: 'Tiny Cloud Nursery - A Safe Place for Little Learners',
    description: 'Quality early childhood care and education for ages 0-2 years in St. Peters, St.Kitts.',
    images: ['/og-image.png'],
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script src="https://apps.abacus.ai/chatllm/appllm-lib.js"></script>
      </head>
      <body className={inter.className}>
        <Providers>
          <Navigation />
          {children}
          <Footer />
          <Toaster 
            position="top-center"
            toastOptions={{
              style: {
                background: '#fff',
                color: '#333',
                border: '1px solid #e5e7eb',
                borderRadius: '12px',
                padding: '16px',
              },
            }}
          />
        </Providers>
      </body>
    </html>
  );
}