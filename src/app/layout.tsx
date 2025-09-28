import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Toaster } from '@/components/ui/sonner';
import { ErrorBoundary } from '@/components/providers/error-boundary';
import { WalletProviderWrapper } from '@/components/providers/wallet-provider-wrapper';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'MIDOPS - Privacy-First Voting Platform',
  description: 'A decentralized governance platform built on Midnight Network, enabling secure and anonymous voting with zero-knowledge proofs.',
  keywords: ['midnight', 'governance', 'voting', 'privacy', 'blockchain', 'zero-knowledge'],
  authors: [{ name: 'MIDOPS Team' }],
  openGraph: {
    title: 'MIDOPS',
    description: 'Privacy-First Voting Platform on Midnight Network',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} antialiased bg-slate-50`}>
        <ErrorBoundary>
          <WalletProviderWrapper>
            <div className="min-h-screen flex flex-col">
              {children}
            </div>
            <Toaster 
              position="top-right"
              toastOptions={{
                duration: 4000,
                style: {
                  background: 'white',
                  border: '1px solid #e2e8f0',
                  color: '#1e293b',
                },
              }}
            />
          </WalletProviderWrapper>
        </ErrorBoundary>
      </body>
    </html>
  );
}