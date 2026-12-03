import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  transpilePackages: ['next-mdx-remote'],
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'anvax.in' }],
        destination: 'https://www.anvax.in/:path*',
        permanent: true,
      },
      // Redirect removed test post so Google gets a 301 instead of a 404
      {
        source: '/blog/test-post',
        destination: '/blog',
        permanent: true,
      },
      // Status page hosted on external uptime service
      {
        source: '/status',
        destination: 'https://status.anvax.in',
        permanent: false,
      },
      // /deployment and /trust merged into /security
      { source: '/deployment', destination: '/security', permanent: true },
      { source: '/trust', destination: '/security', permanent: true },
      // Search retired; Chat renamed Assistant; Integrations renamed Connectors
      { source: '/platform/search', destination: '/platform/assistant', permanent: true },
      { source: '/platform/chat', destination: '/platform/assistant', permanent: true },
      { source: '/integrations', destination: '/connectors', permanent: true },
      { source: '/platform/governance', destination: '/security#governance', permanent: true },
      { source: '/industries/accountancy-audit', destination: '/industries', permanent: true },
      { source: '/industries/architecture-engineering-construction', destination: '/industries', permanent: true },
      { source: '/industries/insurance-brokers-mgas', destination: '/industries/insurance', permanent: true },
      { source: '/industries/legal-professional-services', destination: '/industries/legal', permanent: true },
      { source: '/industries/public-sector', destination: '/industries/public-sector-government', permanent: true },
      { source: '/industries/wealth-asset-management', destination: '/industries/financial-services', permanent: true },
    ]
  },
}

export default nextConfig
