import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';
import { TransactionManager, type CreateProposalParams, type VoteParams, type TransactionStatus } from '../contracts';
import { useWalletStore } from './wallet-store';
import { type TransactionId } from '../wallet/providers';

interface GovernanceState {
  transactionManager?: TransactionManager;
  pendingTransactions: TransactionStatus[];
  isInitialized: boolean;
}

interface GovernanceActions {
  initialize: () => void;
  createProposal: (params: CreateProposalParams) => Promise<TransactionId>;
  castVote: (params: VoteParams) => Promise<TransactionId>;
  executeProposal: (proposalId: string) => Promise<TransactionId>;
  getTransactionStatus: (txId: string) => TransactionStatus | undefined;
  clearCompletedTransactions: () => void;
}

type GovernanceStore = GovernanceState & GovernanceActions;

// Mock contract address for demo
const GOVERNANCE_CONTRACT_ADDRESS = '0x1234567890abcdef1234567890abcdef12345678';

export const useGovernanceStore = create<GovernanceStore>()(
  subscribeWithSelector((set, get) => ({
    // Initial state
    pendingTransactions: [],
    isInitialized: false,

    // Actions
    initialize: () => {
      const walletState = useWalletStore.getState();
      
      if (walletState.isConnected && walletState.walletManager.appProviders) {
        const transactionManager = new TransactionManager(
          walletState.walletManager.appProviders,
          GOVERNANCE_CONTRACT_ADDRESS
        );

        set({
          transactionManager,
          isInitialized: true,
        });

        console.log('Governance store initialized');
      }
    },

    createProposal: async (params: CreateProposalParams): Promise<TransactionId> => {
      const { transactionManager } = get();
      
      if (!transactionManager) {
        throw new Error('Transaction manager not initialized');
      }

      try {
        const txId = await transactionManager.createProposal(params);
        
        // Update pending transactions
        set((state) => ({
          pendingTransactions: transactionManager.getPendingTransactions(),
        }));

        return txId;
      } catch (error) {
        console.error('Failed to create proposal:', error);
        throw error;
      }
    },

    castVote: async (params: VoteParams): Promise<TransactionId> => {
      const { transactionManager } = get();
      
      if (!transactionManager) {
        throw new Error('Transaction manager not initialized');
      }

      try {
        const txId = await transactionManager.castVote(params);
        
        // Update pending transactions
        set((state) => ({
          pendingTransactions: transactionManager.getPendingTransactions(),
        }));

        return txId;
      } catch (error) {
        console.error('Failed to cast vote:', error);
        throw error;
      }
    },

    executeProposal: async (proposalId: string): Promise<TransactionId> => {
      const { transactionManager } = get();
      
      if (!transactionManager) {
        throw new Error('Transaction manager not initialized');
      }

      try {
        const txId = await transactionManager.executeProposal(proposalId);
        
        // Update pending transactions
        set((state) => ({
          pendingTransactions: transactionManager.getPendingTransactions(),
        }));

        return txId;
      } catch (error) {
        console.error('Failed to execute proposal:', error);
        throw error;
      }
    },

    getTransactionStatus: (txId: string): TransactionStatus | undefined => {
      const { transactionManager } = get();
      return transactionManager?.getTransactionStatus(txId);
    },

    clearCompletedTransactions: () => {
      const { transactionManager } = get();
      
      if (transactionManager) {
        transactionManager.clearCompletedTransactions();
        set({
          pendingTransactions: transactionManager.getPendingTransactions(),
        });
      }
    },
  }))
);

// Subscribe to wallet connection changes to initialize governance
useWalletStore.subscribe(
  (state) => state.isConnected,
  (isConnected) => {
    if (isConnected) {
      // Small delay to ensure providers are ready
      setTimeout(() => {
        useGovernanceStore.getState().initialize();
      }, 100);
    } else {
      // Reset governance state when wallet disconnects
      useGovernanceStore.setState({
        transactionManager: undefined,
        pendingTransactions: [],
        isInitialized: false,
      });
    }
  }
);

// Selectors
export const useTransactionManager = () => useGovernanceStore((state) => state.transactionManager);
export const usePendingTransactions = () => useGovernanceStore((state) => state.pendingTransactions);
export const useIsGovernanceInitialized = () => useGovernanceStore((state) => state.isInitialized);
export const useGovernanceActions = () => useGovernanceStore((state) => ({
  createProposal: state.createProposal,
  castVote: state.castVote,
  executeProposal: state.executeProposal,
  getTransactionStatus: state.getTransactionStatus,
  clearCompletedTransactions: state.clearCompletedTransactions,
}));
