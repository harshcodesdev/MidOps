export enum WalletErrorType {
  EXTENSION_NOT_FOUND = 'EXTENSION_NOT_FOUND',
  EXTENSION_NOT_ENABLED = 'EXTENSION_NOT_ENABLED',
  VERSION_INCOMPATIBLE = 'VERSION_INCOMPATIBLE',
  CONNECTION_TIMEOUT = 'CONNECTION_TIMEOUT',
  AUTHORIZATION_FAILED = 'AUTHORIZATION_FAILED',
  TRANSACTION_FAILED = 'TRANSACTION_FAILED',
  NETWORK_ERROR = 'NETWORK_ERROR',
}

export class WalletError extends Error {
  constructor(
    public type: WalletErrorType,
    message: string,
    public originalError?: Error
  ) {
    super(message);
    this.name = 'WalletError';
  }
}

export const handleWalletError = (error: unknown): WalletError => {
  if (error instanceof WalletError) {
    return error;
  }

  const message = error instanceof Error ? error.message : String(error);
  
  if (message.includes('Extension installed')) {
    return new WalletError(WalletErrorType.EXTENSION_NOT_FOUND, message);
  }
  
  if (message.includes('Extension enabled')) {
    return new WalletError(WalletErrorType.EXTENSION_NOT_ENABLED, message);
  }
  
  if (message.includes('Incompatible version')) {
    return new WalletError(WalletErrorType.VERSION_INCOMPATIBLE, message);
  }
  
  if (message.includes('timeout')) {
    return new WalletError(WalletErrorType.CONNECTION_TIMEOUT, message);
  }
  
  if (message.includes('not authorized')) {
    return new WalletError(WalletErrorType.AUTHORIZATION_FAILED, message);
  }

  return new WalletError(WalletErrorType.NETWORK_ERROR, message, error instanceof Error ? error : undefined);
};

export const getErrorMessage = (error: WalletError): string => {
  switch (error.type) {
    case WalletErrorType.EXTENSION_NOT_FOUND:
      return 'Lace wallet extension not found. Please install it from the Chrome Web Store.';
    case WalletErrorType.EXTENSION_NOT_ENABLED:
      return 'Lace wallet extension is not enabled. Please enable it in your browser.';
    case WalletErrorType.VERSION_INCOMPATIBLE:
      return 'Incompatible wallet version. Please update your Lace wallet extension.';
    case WalletErrorType.CONNECTION_TIMEOUT:
      return 'Connection timeout. Please try again.';
    case WalletErrorType.AUTHORIZATION_FAILED:
      return 'Authorization failed. Please grant permission to connect.';
    case WalletErrorType.TRANSACTION_FAILED:
      return 'Transaction failed. Please check your balance and try again.';
    default:
      return 'An unexpected error occurred. Please try again.';
  }
};
