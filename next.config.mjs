/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: []
  },
  async redirects() {
    return [
      {
        source: "/classic-sub",
        destination: "/classic-sub/index.html",
        permanent: false
      },
      ...[
        ["/zendesk", "/zendesk/index.html"],
        ["/zendesk/network", "/zendesk/network/index.html"],
        ["/l5", "/l5/index.html"],
        ["/l5.ai", "/l5/index.html"],
        ["/zendesk-ai-services-consultant", "/zendesk-ai-services-consultant/index.html"],
        ["/ZendeskAIServiceConsultant", "/zendesk-ai-services-consultant/index.html"],
        ["/deck", "/deck/index.html"]
      ].map(([source, destination]) => ({ source, destination, permanent: false }))
    ];
  },
  async headers() {
    const isProd = process.env.NODE_ENV === "production";
    const scriptSrc = isProd
      ? "script-src 'self' 'unsafe-inline'"
      : "script-src 'self' 'unsafe-inline' 'unsafe-eval'";

    const csp = [
      "default-src 'self'",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'none'",
      "img-src 'self' data: blob:",
      "font-src 'self'",
      "style-src 'self' 'unsafe-inline'",
      scriptSrc,
      "connect-src 'self'",
      "media-src 'self' blob:",
      "object-src 'none'",
      "upgrade-insecure-requests"
    ].join("; ");

    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" }
        ]
      }
    ];
  }
};

export default nextConfig;
