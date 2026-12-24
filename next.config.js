/** @type {import('next').NextConfig} */

const MTA_STS_HOST = "mta-sts.enrilotechnologies.com";
const MTA_STS_PATH = "/.well-known/mta-sts.txt";

const nextConfig = {
  reactStrictMode: true,

  async headers() {
    return [
      {
        // MTA-STS policy (RFC 8461) must be served as text/plain over HTTPS.
        source: MTA_STS_PATH,
        headers: [
          { key: "Content-Type", value: "text/plain; charset=utf-8" },
          { key: "Cache-Control", value: "public, max-age=3600" },
        ],
      },
    ];
  },

  async redirects() {
    return [
      {
        // On the mta-sts subdomain, serve only the policy file; send every
        // other path to the main site. The policy path itself must NOT redirect.
        source: "/:path((?!\\.well-known/mta-sts\\.txt$).*)",
        has: [{ type: "host", value: MTA_STS_HOST }],
        destination: "https://www.enrilotechnologies.com/:path",
        permanent: true,
      },
      {
        // The terms page used to live at /terms; Google still has that URL.
        source: "/terms",
        destination: "/terms-of-service",
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
