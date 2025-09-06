/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    appDir: false, // Force Pages Router only
  },
}

module.exports = nextConfig
