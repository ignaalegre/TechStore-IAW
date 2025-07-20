import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    domains: ['cdn.pixabay.com'],
  },
  webpack: (config, { isServer }) => {
    if (isServer) {
      config.externals.push({
        mysql: 'commonjs mysql',
        'react-native-sqlite-storage': 'commonjs react-native-sqlite-storage',
        '@sap/hana-client': 'commonjs @sap/hana-client',
        '@sap/hana-client/extension/Stream': 'commonjs @sap/hana-client/extension/Stream',
      });
    }
    return config;
  },
};

export default nextConfig;