const inDevelopment = process.env.NODE_ENV === "development";

const scripts = ["'self'", "'unsafe-inline'"];
const connections = ["'self'"];
if (inDevelopment) {
  scripts.push("'unsafe-eval'", "https://va.vercel-scripts.com");
  connections.push("ws:");
}

const policy = [
  "default-src 'self'",
  "script-src " + scripts.join(" "),
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "connect-src " + connections.join(" "),
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
];

const securityHeaders = [
  { key: "Content-Security-Policy", value: policy.join("; ") },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  cacheComponents: true,
  partialPrefetching: false,
  poweredByHeader: false,
  images: {
    remotePatterns: [
      new URL("https://s4.anilist.co/file/anilistcdn/media/manga/**"),
      new URL("https://i.scdn.co/image/**"),
      new URL("https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/**"),
    ],
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
