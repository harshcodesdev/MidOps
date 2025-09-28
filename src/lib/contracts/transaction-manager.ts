import { type TransactionId } from '../wallet/providers';
import { GovernanceContract, type CreateProposalParams, type VoteParams } from './governance-contract';
import { type AppProviders } from '../wallet/providers';
import { WalletError, WalletErrorType } from '../wallet/errors';

export interface TransactionStatus {
  id: TransactionId;
  status: 'pending' | 'confirmed' | 'failed';
  confirmations: number;
  timestamp: Date;
  type: 'proposal' | 'vote' | 'execution';
  details?: Record<string, unknown>;
}

export class TransactionManager {
  private governanceContract: GovernanceContract;
  private providers: AppProviders;
  private pendingTransactions: Map<string, TransactionStatus> = new Map();

  constructor(providers: AppProviders, contractAddress: string) {
    this.providers = providers;
    this.governanceContract = new GovernanceContract(providers, contractAddress);
  }

  /**
   * Create a new governance proposal
   */
  async createProposal(params: CreateProposalParams): Promise<TransactionId> {
    try {
      console.log('TransactionManager: Creating proposal', params);

      // Validate parameters
      this.validateProposalParams(params);

      // Create the proposal transaction
      const txId = await this.governanceContract.createProposal(params);

      // Track the transaction
      this.trackTransaction(txId, 'proposal', params as unknown as Record<string, unknown>);

      return txId;
    } catch (error) {
      console.error('TransactionManager: Failed to create proposal', error);
      throw new WalletError(
        WalletErrorType.TRANSACTION_FAILED,
        'Failed to create proposal: ' + (error instanceof Error ? error.message : String(error))
      );
    }
  }

  /**
   * Cast a vote on a proposal
   */
  async castVote(params: VoteParams): Promise<TransactionId> {
    try {
      console.log('TransactionManager: Casting vote', params);

      // Validate parameters
      this.validateVoteParams(params);

      // Check if user has already voted
      const hasVoted = await this.governanceContract.hasUserVoted(
        params.proposalId,
        this.providers.walletProvider.coinPublicKey
      );

      if (hasVoted) {
        throw new Error('You have already voted on this proposal');
      }

      // Cast the vote
      const txId = await this.governanceContract.castVote(params);

      // Track the transaction
      this.trackTransaction(txId, 'vote', params as unknown as Record<string, unknown>);

      return txId;
    } catch (error) {
      console.error('TransactionManager: Failed to cast vote', error);
      throw new WalletError(
        WalletErrorType.TRANSACTION_FAILED,
        'Failed to cast vote: ' + (error instanceof Error ? error.message : String(error))
      );
    }
  }

  /**
   * Execute a passed proposal
   */
  async executeProposal(proposalId: string): Promise<TransactionId> {
    try {
      console.log('TransactionManager: Executing proposal', proposalId);

      // Get proposal details
      const proposal = await this.governanceContract.getProposal(proposalId);
      if (!proposal) {
        throw new Error('Proposal not found');
      }

      if (proposal.status !== 'passed') {
        throw new Error('Proposal has not passed and cannot be executed');
      }

      if (proposal.executed) {
        throw new Error('Proposal has already been executed');
      }

      // Execute the proposal
      const txId = await this.governanceContract.executeProposal(proposalId);

      // Track the transaction
      this.trackTransaction(txId, 'execution', { proposalId });

      return txId;
    } catch (error) {
      console.error('TransactionManager: Failed to execute proposal', error);
      throw new WalletError(
        WalletErrorType.TRANSACTION_FAILED,
        'Failed to execute proposal: ' + (error instanceof Error ? error.message : String(error))
      );
    }
  }

  /**
   * Get transaction status
   */
  getTransactionStatus(txId: string): TransactionStatus | undefined {
    return this.pendingTransactions.get(txId);
  }

  /**
   * Get all pending transactions
   */
  getPendingTransactions(): TransactionStatus[] {
    return Array.from(this.pendingTransactions.values());
  }

  /**
   * Monitor transaction confirmations
   */
  async monitorTransaction(txId: string): Promise<void> {
    const transaction = this.pendingTransactions.get(txId);
    if (!transaction) {
      return;
    }

    try {
      // This would typically query the blockchain for transaction status
      // For now, we'll simulate the monitoring process
      console.log('Monitoring transaction:', txId);

      // Simulate confirmation process
      setTimeout(() => {
        const tx = this.pendingTransactions.get(txId);
        if (tx) {
          tx.status = 'confirmed';
          tx.confirmations = 6; // Simulate 6 confirmations
          this.pendingTransactions.set(txId, tx);
          console.log('Transaction confirmed:', txId);
        }
      }, 5000); // Simulate 5 second confirmation time

    } catch (error) {
      console.error('Failed to monitor transaction:', error);
      const tx = this.pendingTransactions.get(txId);
      if (tx) {
        tx.status = 'failed';
        this.pendingTransactions.set(txId, tx);
      }
    }
  }

  /**
   * Get governance contract instance
   */
  getGovernanceContract(): GovernanceContract {
    return this.governanceContract;
  }

  /**
   * Private method to validate proposal parameters
   */
  private validateProposalParams(params: CreateProposalParams): void {
    if (!params.title || params.title.trim().length < 10) {
      throw new Error('Proposal title must be at least 10 characters long');
    }

    if (!params.description || params.description.trim().length < 50) {
      throw new Error('Proposal description must be at least 50 characters long');
    }

    if (!params.category || params.category.trim().length === 0) {
      throw new Error('Proposal category is required');
    }

    if (params.duration < 1 || params.duration > 30 * 24 * 60 * 60) {
      throw new Error('Proposal duration must be between 1 second and 30 days');
    }
  }

  /**
   * Private method to validate vote parameters
   */
  private validateVoteParams(params: VoteParams): void {
    if (!params.proposalId || params.proposalId.trim().length === 0) {
      throw new Error('Proposal ID is required');
    }

    if (params.vote !== 'for' && params.vote !== 'against') {
      throw new Error('Vote must be either "for" or "against"');
    }
  }

  /**
   * Private method to track transactions
   */
  private trackTransaction(
    txId: TransactionId,
    type: TransactionStatus['type'],
    details: Record<string, unknown>
  ): void {
    const transaction: TransactionStatus = {
      id: txId,
      status: 'pending',
      confirmations: 0,
      timestamp: new Date(),
      type,
      details,
    };

    this.pendingTransactions.set(txId, transaction);

    // Start monitoring the transaction
    this.monitorTransaction(txId);
  }

  /**
   * Clear completed transactions
   */
  clearCompletedTransactions(): void {
    for (const [txId, transaction] of this.pendingTransactions.entries()) {
      if (transaction.status === 'confirmed' || transaction.status === 'failed') {
        // Keep transactions for 1 hour after completion
        const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000);
        if (transaction.timestamp < oneHourAgo) {
          this.pendingTransactions.delete(txId);
        }
      }
    }
  }
}
