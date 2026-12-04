import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Custom server.js (required for GoDaddy's PORT/0.0.0.0 binding) still uses
  // Next's own request handler, so no `output` mode override is needed here.

  // GoDaddy's Preview environment serves the app through a proxy on
  // *.airoapp.ai rather than the dev server's own origin, which Next's dev
  // server blocks by default (see Next.js `allowedDevOrigins`).
  allowedDevOrigins: ['*.airoapp.ai'],

  // /pricing became /coworking when services were split out into separate
  // pages — keep old links/bookmarks working (query string is preserved).
  async redirects() {
    return [
      { source: '/pricing', destination: '/coworking', permanent: true },
      { source: '/space-features', destination: '/the-space', permanent: true },
      // Campaign URL printed on adverts. Temporary (307) so browsers don't
      // cache it — the destination can change when the campaign ends.
      { source: '/summer', destination: '/coworking', permanent: false },
    ];
  },
};

export default nextConfig;
