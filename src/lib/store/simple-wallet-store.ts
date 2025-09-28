'use client';

import { create } from 'zustand';
import { SimpleWalletConnector, type SimpleWalletState } from '../wallet/simple-connector';

interface SimpleWalletStore extends SimpleWalletState {
  walletConnector: SimpleWalletConnector | null;
  connect: () => Promise<void>;
  disconnect: () => Promise<void>;
  createProposal: (data: Record<string, unknown>) => Promise<string>;
  castVote: (proposalId: string, vote: 'for' | 'against') => Promise<string>;
  clearError: () => void;
}

// Create a singleton wallet connector instance (only on client side)
let walletConnector: SimpleWalletConnector | null = null;

const getWalletConnector = () => {
  if (typeof window === 'undefined') {
    return null;
  }
  if (!walletConnector) {
    walletConnector = new SimpleWalletConnector();
  }
  return walletConnector;
};

export const useSimpleWalletStore = create<SimpleWalletStore>()((set) => {
    // Define stable action functions
    const connectAction = async () => {
      const connector = getWalletConnector();
      if (!connector) {
        throw new Error('Wallet connector not available on server side');
      }
      
      try {
        set({ isConnecting: true, error: undefined });
        await connector.connect();
        const walletState = connector.getState();
        set({
          isConnected: walletState.isConnected,
          isConnecting: false,
          walletInfo: walletState.walletInfo,
          error: walletState.error,
        });
      } catch (error) {
        console.error('Connect action failed:', error);
        set({
          isConnected: false,
          isConnecting: false,
          error: error instanceof Error ? error.message : 'Failed to connect wallet',
        });
        throw error;
      }
    };

    const disconnectAction = async () => {
      const connector = getWalletConnector();
      if (!connector) {
        return;
      }
      
      try {
        await connector.disconnect();
        set({
          isConnected: false,
          isConnecting: false,
          walletInfo: undefined,
          error: undefined,
        });
      } catch (error) {
        console.error('Disconnect action failed:', error);
        set({
          error: error instanceof Error ? error.message : 'Failed to disconnect wallet',
        });
      }
    };

    const createProposalAction = async (data: Record<string, unknown>) => {
      const connector = getWalletConnector();
      if (!connector) {
        throw new Error('Wallet connector not available on server side');
      }
      
      try {
        return await connector.createProposal(data);
      } catch (error) {
        console.error('Create proposal action failed:', error);
        set({
          error: error instanceof Error ? error.message : 'Failed to create proposal',
        });
        throw error;
      }
    };

    const castVoteAction = async (proposalId: string, vote: 'for' | 'against') => {
      const connector = getWalletConnector();
      if (!connector) {
        throw new Error('Wallet connector not available on server side');
      }
      
      try {
        return await connector.castVote(proposalId, vote);
      } catch (error) {
        console.error('Cast vote action failed:', error);
        set({
          error: error instanceof Error ? error.message : 'Failed to cast vote',
        });
        throw error;
      }
    };

    const clearErrorAction = () => {
      set({ error: undefined });
    };

    return {
      // Initial state
      isConnected: false,
      isConnecting: false,
      walletConnector: getWalletConnector(),

      // Stable action references
      connect: connectAction,
      disconnect: disconnectAction,
      createProposal: createProposalAction,
      castVote: castVoteAction,
      clearError: clearErrorAction,
    };
  });

// Selectors for better performance - using direct property access to avoid function recreation
export const useSimpleWalletInfo = () => useSimpleWalletStore((state) => state.walletInfo);
export const useSimpleIsConnected = () => useSimpleWalletStore((state) => state.isConnected);
export const useSimpleIsConnecting = () => useSimpleWalletStore((state) => state.isConnecting);
export const useSimpleWalletError = () => useSimpleWalletStore((state) => state.error);

// Use individual selectors for actions to avoid object recreation
export const useSimpleConnect = () => useSimpleWalletStore((state) => state.connect);
export const useSimpleDisconnect = () => useSimpleWalletStore((state) => state.disconnect);
export const useSimpleCreateProposal = () => useSimpleWalletStore((state) => state.createProposal);
export const useSimpleCastVote = () => useSimpleWalletStore((state) => state.castVote);
export const useSimpleClearError = () => useSimpleWalletStore((state) => state.clearError);

// Combined actions hook for convenience
export const useSimpleWalletActions = () => {
  const connect = useSimpleConnect();
  const disconnect = useSimpleDisconnect();
  const createProposal = useSimpleCreateProposal();
  const castVote = useSimpleCastVote();
  const clearError = useSimpleClearError();
  
  return {
    connect,
    disconnect,
    createProposal,
    castVote,
    clearError,
  };
};
