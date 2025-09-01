/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enable App Router (required for Next.js 13)
  experimental: {
    appDir: true,
  },
  
  // Disable webpack caching to avoid Windows file system issues
  webpack: (config, { dev, isServer }) => {
    if (!dev && !isServer) {
      config.cache = false;
    }
    
    // Fix for Windows file system issues
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
      };
    }
    
    // Disable file system operations that cause issues on Windows
    config.infrastructureLogging = {
      level: 'error',
    };
    
    return config;
  },
  
  // Use SWC instead of Babel for better Windows compatibility
  swcMinify: true,
};

module.exports = nextConfig;
