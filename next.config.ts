import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
    ],
  },
  webpack: (config) => {
    // This is a workaround for a deep dependency issue in Genkit's tracing libraries.
    // It tells Webpack to ignore this specific, problematic module during the build,
    // as it is not needed for the application's core functionality.
    config.externals.push('@opentelemetry/exporter-jaeger');
    return config;
  },
};

export default nextConfig;
