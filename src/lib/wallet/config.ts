export interface NetworkConfig {
  readonly indexer: string;
  readonly indexerWS: string;
  readonly node: string;
  readonly proofServer: string;
  readonly privateStateStoreName: string;
  readonly zkConfigPath: string;
}

export const TESTNET_CONFIG: NetworkConfig = {
  indexer: 'https://indexer.testnet-02.midnight.network/api/v1/graphql',
  indexerWS: 'wss://indexer.testnet-02.midnight.network/api/v1/graphql/ws',
  node: 'https://rpc.testnet-02.midnight.network',
  proofServer: 'https://lace-dev.proof-pub.stg.midnight.tools',
  privateStateStoreName: 'midnight-governance-private-state',
  zkConfigPath: typeof window !== 'undefined' ? window.location.origin : '',
};

export const NETWORK_IDS = {
  ledger: 'ledger-network-id',
  zswap: 'zswap-network-id',
};
