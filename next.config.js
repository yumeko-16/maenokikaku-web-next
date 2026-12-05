/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: true,
  experimental: {
    agentUpgrade: false,
  },
};

module.exports = nextConfig;
