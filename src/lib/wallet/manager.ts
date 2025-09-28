import { BehaviorSubject, type Observable } from 'rxjs';
import { type DAppConnectorWalletAPI, type ServiceUriConfig } from '@midnight-ntwrk/dapp-connector-api';
import { LaceWalletConnector, type WalletInfo } from './connector';
import { ProviderFactory, type AppProviders } from './providers';
import { TESTNET_CONFIG } from './config';
import { WalletError, WalletErrorType, handleWalletError } from './errors';

export interface WalletState {
  isConnected: boolean;
  walletInfo?: WalletInfo;
  isConnecting: boolean;
  error?: WalletError;
}

export class WalletManager {
  private connector: LaceWalletConnector;
  private wallet?: DAppConnectorWalletAPI;
  private uris?: ServiceUriConfig;
  private providers?: AppProviders;
  private walletStateSubject = new BehaviorSubject<WalletState>({
    isConnected: false,
    isConnecting: false,
  });

  constructor() {
    this.connector = new LaceWalletConnector();
  }

  get walletState$(): Observable<WalletState> {
    return this.walletStateSubject.asObservable();
  }

  get currentState(): WalletState {
    return this.walletStateSubject.value;
  }

  get isConnected(): boolean {
    return this.walletStateSubject.value.isConnected;
  }

  get walletInfo(): WalletInfo | undefined {
    return this.walletStateSubject.value.walletInfo;
  }

  get appProviders(): AppProviders | undefined {
    return this.providers;
  }

  async connect(): Promise<void> {
    if (this.currentState.isConnecting) {
      return;
    }

    this.walletStateSubject.next({
      ...this.currentState,
      isConnecting: true,
      error: undefined,
    });

    try {
      if (!this.connector.isWalletAvailable()) {
        throw new WalletError(WalletErrorType.EXTENSION_NOT_FOUND, 'Wallet not available');
      }

      const { wallet, uris } = await this.connector.connect();
      const walletInfo = await this.connector.getWalletState(wallet);

      this.wallet = wallet;
      this.uris = uris;
      this.providers = await ProviderFactory.createProviders(
        wallet,
        uris,
        TESTNET_CONFIG,
        walletInfo
      );

      this.walletStateSubject.next({
        isConnected: true,
        walletInfo,
        isConnecting: false,
        error: undefined,
      });

      console.log('Wallet connected successfully:', walletInfo);
    } catch (error) {
      const walletError = handleWalletError(error);
      console.error('Failed to connect wallet:', walletError);
      
      this.walletStateSubject.next({
        isConnected: false,
        isConnecting: false,
        error: walletError,
      });

      throw walletError;
    }
  }

  async disconnect(): Promise<void> {
    this.wallet = undefined;
    this.uris = undefined;
    this.providers = undefined;
    
    this.walletStateSubject.next({
      isConnected: false,
      isConnecting: false,
      error: undefined,
    });

    // Clear any stored data
    if (typeof window !== 'undefined') {
      localStorage.removeItem('lace-wallet-mode');
    }

    console.log('Wallet disconnected');
  }

  async refreshWalletInfo(): Promise<void> {
    if (!this.wallet || !this.isConnected) {
      return;
    }

    try {
      const walletInfo = await this.connector.getWalletState(this.wallet);
      this.walletStateSubject.next({
        ...this.currentState,
        walletInfo,
      });
    } catch (error) {
      console.error('Failed to refresh wallet info:', error);
    }
  }

  clearError(): void {
    this.walletStateSubject.next({
      ...this.currentState,
      error: undefined,
    });
  }
}
