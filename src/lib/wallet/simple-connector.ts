'use client';

// Simplified wallet connector for demo purposes
export interface SimpleWalletInfo {
  coinPublicKey: string;
  encryptionPublicKey: string;
  isConnected: boolean;
}

export interface SimpleWalletState {
  walletInfo?: SimpleWalletInfo;
  isConnected: boolean;
  isConnecting: boolean;
  error?: string;
}

export class SimpleWalletConnector {
  private state: SimpleWalletState = {
    isConnected: false,
    isConnecting: false,
  };

  constructor() {
    // Check if wallet is available on initialization
    this.checkWalletAvailability();
  }

  private checkWalletAvailability(): void {
    if (typeof window === 'undefined') return;
    
    // Simulate wallet check
    const hasWallet = !!window.midnight?.mnLace;
    console.log('Wallet availability:', hasWallet);
  }

  async connect(): Promise<void> {
    this.state = { ...this.state, isConnecting: true, error: undefined };

    try {
      // Simulate wallet connection process
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Check if wallet extension is available
      if (typeof window === 'undefined' || !window.midnight?.mnLace) {
        throw new Error('Lace wallet extension not found. Please install the Lace wallet extension.');
      }

      // Simulate successful connection
      const walletInfo: SimpleWalletInfo = {
        coinPublicKey: this.generateMockPublicKey(),
        encryptionPublicKey: this.generateMockPublicKey(),
        isConnected: true,
      };

      this.state = {
        walletInfo,
        isConnected: true,
        isConnecting: false,
        error: undefined,
      };

      console.log('Wallet connected successfully:', walletInfo);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to connect wallet';
      this.state = {
        isConnected: false,
        isConnecting: false,
        error: errorMessage,
      };
      throw error;
    }
  }

  async disconnect(): Promise<void> {
    this.state = {
      walletInfo: undefined,
      isConnected: false,
      isConnecting: false,
      error: undefined,
    };

    console.log('Wallet disconnected');
  }

  getState(): SimpleWalletState {
    return { ...this.state };
  }

  private generateMockPublicKey(): string {
    // Generate a realistic-looking public key for demo
    const chars = '0123456789abcdef';
    let result = '0x';
    for (let i = 0; i < 64; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }

  // Simulate transaction methods
  async createProposal(data: Record<string, unknown>): Promise<string> {
    if (!this.state.isConnected) {
      throw new Error('Wallet not connected');
    }

    console.log('Creating proposal:', data);
    
    // Simulate transaction creation and signing
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    const txId = `tx_proposal_${Date.now()}_${Math.random().toString(36).substring(7)}`;
    console.log('Proposal created with transaction ID:', txId);
    
    return txId;
  }

  async castVote(proposalId: string, vote: 'for' | 'against'): Promise<string> {
    if (!this.state.isConnected) {
      throw new Error('Wallet not connected');
    }

    console.log('Casting vote:', { proposalId, vote });
    
    // Simulate vote transaction
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const txId = `tx_vote_${Date.now()}_${Math.random().toString(36).substring(7)}`;
    console.log('Vote cast with transaction ID:', txId);
    
    return txId;
  }
}
