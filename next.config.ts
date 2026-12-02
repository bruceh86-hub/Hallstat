import type { NextConfig } from "next";

/**
 * Permanent (308) redirects for URLs from the old Wix site, so links and search results keep working.
 * Each points straight at its closest equivalent page (no chains, never the homepage by default).
 * Legacy URLs known from Google Search Console and search-engine indexes, Dec 2026.
 *
 * Not redirected yet: /post/the-case-against-latex-foley-catheters-why-silicone-should-be-the-new-standard
 * (and its shortened ".../why-silicone-should-be-the-new" variant). The original article text could not be
 * recovered; it should be restored from the owner's Wix blog export, then redirected to its new /news/ URL.
 */
const legacyRedirects = [
  { source: "/hallstat-foley-system", destination: "/technology" }, // old product page
  { source: "/our-team", destination: "/about#team" }, // old team page → team section of About
  { source: "/our-vision", destination: "/about" }, // old vision page → About (mission)
  { source: "/contact-us", destination: "/contact" }, // old contact page
  { source: "/blog", destination: "/news" }, // old Wix blog index → newsroom
];

const nextConfig: NextConfig = {
  async redirects() {
    return legacyRedirects.map((r) => ({ ...r, permanent: true }));
  },
};

export default nextConfig;
