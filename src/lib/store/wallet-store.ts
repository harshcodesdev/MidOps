import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';
import { WalletManager, type WalletState, type WalletInfo } from '../wallet';

interface WalletStore extends WalletState {
  walletManager: WalletManager;
  connect: () => Promise<void>;
  disconnect: () => Promise<void>;
  refreshWalletInfo: () => Promise<void>;
  clearError: () => void;
}

export const useWalletStore = create<WalletStore>()(
  subscribeWithSelector((set, get) => {
    const walletManager = new WalletManager();

    // Subscribe to wallet state changes
    walletManager.walletState$.subscribe((state) => {
      set(state);
    });

    return {
      // Initial state
      isConnected: false,
      isConnecting: false,
      walletManager,

      // Actions
      connect: async () => {
        try {
          await walletManager.connect();
        } catch (error) {
          // Error is already handled in the manager and reflected in state
          console.error('Connect action failed:', error);
        }
      },

      disconnect: async () => {
        await walletManager.disconnect();
      },

      refreshWalletInfo: async () => {
        await walletManager.refreshWalletInfo();
      },

      clearError: () => {
        walletManager.clearError();
      },
    };
  })
);

// Selectors for better performance
export const useWalletInfo = () => useWalletStore((state) => state.walletInfo);
export const useIsConnected = () => useWalletStore((state) => state.isConnected);
export const useIsConnecting = () => useWalletStore((state) => state.isConnecting);
export const useWalletError = () => useWalletStore((state) => state.error);
export const useWalletActions = () => useWalletStore((state) => ({
  connect: state.connect,
  disconnect: state.disconnect,
  refreshWalletInfo: state.refreshWalletInfo,
  clearError: state.clearError,
}));
