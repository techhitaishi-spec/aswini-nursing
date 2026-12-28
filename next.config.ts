import type { NextConfig } from "next";

// Addresses from the previous website keep working, so old links and search results still land in the right place.
const moved: Record<string, string> = {
  index: "/", aboutus: "/about", administration: "/administration", acadamics: "/academics/bsc-nursing", programs: "/academics/bsc-nursing", admissions: "/admissions",
  alumni: "/alumni", placements: "/placements", news: "/news", press: "/news", results: "/results", contactus: "/contact", infrastructure: "/infrastructure",
  affiliations: "/affiliations", rules: "/rules", gallery: "/gallery", "gallery-details": "/gallery",
};

const config: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [
      { source: "/news-details.php", has: [{ type: "query" as const, key: "title", value: "(?<slug>[a-z-]+)" }], destination: "/news/:slug", permanent: true },
      { source: "/news-details.php", destination: "/news", permanent: true },
      ...Object.entries(moved).map(([from, destination]) => ({ source: `/${from}.php`, destination, permanent: true })),
      { source: "/academics", destination: "/academics/bsc-nursing", permanent: false },
    ];
  },
  async headers() {
    return [
      { source: "/images/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=2592000" }] },
      { source: "/:path*", headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "X-Frame-Options", value: "SAMEORIGIN" },
      ] },
    ];
  },
};
export default config;
