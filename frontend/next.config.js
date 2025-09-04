/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true
  },
  trailingSlash: true,
  env: {
    API_BASE_URL: process.env.API_BASE_URL || 'https://api.your-domain.com'
  }
}

module.exports = nextConfig
