/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config, { isServer }) => {
    // Handle node modules that might cause issues in the browser
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        net: false,
        tls: false,
        crypto: false,
        stream: false,
        url: false,
        zlib: false,
        http: false,
        https: false,
        assert: false,
        os: false,
        path: false,
      };
    }

    return config;
  },
  // Transpile specific packages if needed
  transpilePackages: [
    '@midnight-ntwrk/dapp-connector-api',
    '@midnight-ntwrk/wallet-api',
  ],
};

module.exports = nextConfig;
