'use client';

import React, { useEffect, useState } from 'react';
import { WalletProvider } from '@/lib/wallet/wallet-context';

interface WalletProviderWrapperProps {
  children: React.ReactNode;
}

export const WalletProviderWrapper: React.FC<WalletProviderWrapperProps> = ({ children }) => {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-slate-900 mx-auto mb-4"></div>
          <p className="text-slate-600">Loading wallet...</p>
        </div>
      </div>
    );
  }

  return (
    <WalletProvider>
      {children}
    </WalletProvider>
  );
};
