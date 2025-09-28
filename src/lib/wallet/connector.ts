import {
  type DAppConnectorAPI,
  type DAppConnectorWalletAPI,
  type ServiceUriConfig,
} from '@midnight-ntwrk/dapp-connector-api';
import {
  concatMap,
  filter,
  firstValueFrom,
  interval,
  map,
  of,
  take,
  tap,
  throwError,
  timeout,
  catchError,
} from 'rxjs';
import { pipe as fnPipe } from 'fp-ts/function';
import semver from 'semver';
import { WalletError, WalletErrorType } from './errors';

export interface WalletConnectionResult {
  wallet: DAppConnectorWalletAPI;
  uris: ServiceUriConfig;
}

export interface WalletInfo {
  coinPublicKey: string;
  encryptionPublicKey: string;
}

export class LaceWalletConnector {
  private readonly COMPATIBLE_CONNECTOR_API_VERSION = '1.x';
  private readonly CONNECTION_TIMEOUT = 1000; // 1 second
  private readonly RESPONSE_TIMEOUT = 5000; // 5 seconds

  /**
   * Connects to the Lace wallet extension
   */
  async connect(): Promise<WalletConnectionResult> {
    return firstValueFrom(
      fnPipe(
        interval(100), // Check every 100ms
        map(() => window.midnight?.mnLace),
        tap((connectorAPI) => {
          console.log('Checking for wallet connector API', connectorAPI);
        }),
        filter((connectorAPI): connectorAPI is DAppConnectorAPI => !!connectorAPI),
        concatMap((connectorAPI) =>
          semver.satisfies(connectorAPI.apiVersion, this.COMPATIBLE_CONNECTOR_API_VERSION)
            ? of(connectorAPI)
            : throwError(() => {
                console.error('Incompatible wallet version', {
                  expected: this.COMPATIBLE_CONNECTOR_API_VERSION,
                  actual: connectorAPI.apiVersion,
                });
                return new WalletError(
                  WalletErrorType.VERSION_INCOMPATIBLE,
                  `Incompatible version of Midnight Lace wallet found. Require '${this.COMPATIBLE_CONNECTOR_API_VERSION}', got '${connectorAPI.apiVersion}'.`
                );
              })
        ),
        tap((connectorAPI) => {
          console.log('Compatible wallet connector API found. Connecting.');
        }),
        take(1),
        timeout({
          first: this.CONNECTION_TIMEOUT,
          with: () =>
            throwError(() => {
              console.error('Could not find wallet connector API');
              return new WalletError(
                WalletErrorType.EXTENSION_NOT_FOUND,
                'Could not find Midnight Lace wallet. Extension installed?'
              );
            }),
        }),
        concatMap(async (connectorAPI) => {
          const isEnabled = await connectorAPI.isEnabled();
          console.log('Wallet connector API enabled status', isEnabled);
          return connectorAPI;
        }),
        timeout({
          first: this.RESPONSE_TIMEOUT,
          with: () =>
            throwError(() => {
              console.error('Wallet connector API has failed to respond');
              return new WalletError(
                WalletErrorType.EXTENSION_NOT_ENABLED,
                'Midnight Lace wallet has failed to respond. Extension enabled?'
              );
            }),
        }),
        concatMap(async (connectorAPI) => ({
          walletConnectorAPI: await connectorAPI.enable(),
          connectorAPI,
        })),
        catchError((error) =>
          throwError(() => {
            console.error('Unable to enable connector API', error);
            return new WalletError(
              WalletErrorType.AUTHORIZATION_FAILED,
              'Application is not authorized'
            );
          })
        ),
        concatMap(async ({ walletConnectorAPI, connectorAPI }) => {
          const uris = await connectorAPI.serviceUriConfig();
          console.log('Connected to wallet connector API and retrieved service configuration');
          return { wallet: walletConnectorAPI, uris };
        })
      )
    );
  }

  /**
   * Check if wallet is available
   */
  isWalletAvailable(): boolean {
    return !!window.midnight?.mnLace;
  }

  /**
   * Get wallet state
   */
  async getWalletState(wallet: DAppConnectorWalletAPI): Promise<WalletInfo> {
    const state = await wallet.state();
    return {
      coinPublicKey: state.coinPublicKey,
      encryptionPublicKey: state.encryptionPublicKey,
    };
  }
}
