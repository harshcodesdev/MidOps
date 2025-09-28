'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { type Observable, BehaviorSubject } from 'rxjs';
import { LaceWalletConnector, type WalletInfo } from './lace-connector';
import { toast } from 'sonner';

interface WalletContextType {
  walletInfo: WalletInfo | undefined;
  isConnected: boolean;
  isConnecting: boolean;
  connect: () => Promise<void>;
  disconnect: () => Promise<void>;
  wallet$: Observable<WalletInfo | undefined>;
  error: string | null;
  clearError: () => void;
}

const WalletContext = createContext<WalletContextType | undefined>(undefined);

export const useWallet = (): WalletContextType => {
  const context = useContext(WalletContext);
  if (!context) {
    throw new Error('useWallet must be used within a WalletProvider');
  }
  return context;
};

export const WalletProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [walletInfo, setWalletInfo] = useState<WalletInfo | undefined>(undefined);
  const [isConnecting, setIsConnecting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [walletSubject] = useState(new BehaviorSubject<WalletInfo | undefined>(undefined));
  
  const wallet$ = walletSubject.asObservable();
  const isConnected = !!walletInfo;

  // Check for existing wallet connection on mount
  useEffect(() => {
    const checkExistingConnection = () => {
      const storedWallet = localStorage.getItem('midops-wallet');
      if (storedWallet) {
        try {
          const walletData = JSON.parse(storedWallet);
          setWalletInfo(walletData);
          walletSubject.next(walletData);
        } catch (error) {
          console.error('Failed to parse stored wallet data:', error);
          localStorage.removeItem('midops-wallet');
        }
      }
    };

    checkExistingConnection();
  }, [walletSubject]);

  const connect = async () => {
    if (isConnecting) return;
    
    setIsConnecting(true);
    setError(null);
    
    try {
      const connector = new LaceWalletConnector();
      
      if (!connector.isWalletAvailable()) {
        throw new Error('Lace wallet extension not found. Please install the Lace wallet extension.');
      }

      const { wallet, uris } = await connector.connect();
      const walletData = await connector.getWalletState(wallet);
      
      // Store wallet data
      localStorage.setItem('midops-wallet', JSON.stringify(walletData));
      
      setWalletInfo(walletData);
      walletSubject.next(walletData);
      
      toast.success('Wallet connected successfully!');
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to connect wallet';
      setError(errorMessage);
      console.error('Failed to connect wallet:', error);
      toast.error(errorMessage);
    } finally {
      setIsConnecting(false);
    }
  };

  const disconnect = async () => {
    try {
      const connector = new LaceWalletConnector();
      await connector.disconnect();
      
      setWalletInfo(undefined);
      walletSubject.next(undefined);
      
      toast.success('Wallet disconnected successfully!');
    } catch (error) {
      console.error('Failed to disconnect wallet:', error);
      toast.error('Failed to disconnect wallet');
    }
  };

  const clearError = () => {
    setError(null);
  };

  return (
    <WalletContext.Provider
      value={{
        walletInfo,
        isConnected,
        isConnecting,
        connect,
        disconnect,
        wallet$,
        error,
        clearError,
      }}
    >
      {children}
    </WalletContext.Provider>
  );
};
