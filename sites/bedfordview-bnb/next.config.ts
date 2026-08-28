import path from "node:path";
import type { NextConfig } from "next";

// Cloudflare Pages (and any other static host) builds with NEXT_EXPORT=1.
// Every route in this site is already prerendered, so a static export loses
// nothing except the image optimiser — and while the photography is remote
// placeholder media there is nothing for the optimiser to do anyway. Leave the
// flag off for local dev so `next dev` and the optimiser behave normally.
const STATIC_EXPORT = process.env.NEXT_EXPORT === "1";

const nextConfig: NextConfig = {
  ...(STATIC_EXPORT ? { output: "export" as const } : {}),

  // Pin the Turbopack root to this project. Without it, Next walks up looking
  // for a lockfile and can latch onto one in a parent/home directory.
  turbopack: {
    root: path.resolve(import.meta.dirname),
  },

  agentRules: false,

  images: {
    // Static export has no server to optimise through. When you localise the
    // media (./scripts/fetch-media.sh) AND swap in real photography, either
    // drop the static export or pre-size the files — full-resolution originals
    // served unoptimised is the one real cost of this route.
    unoptimized: STATIC_EXPORT,

    // The placeholder photography is served from the generator's CDN so the
    // mockup runs with nothing to download. Run ./scripts/fetch-media.sh and
    // set NEXT_PUBLIC_MEDIA_BASE=/media/ to self-host — then this whole block
    // can go, along with the last third-party dependency in the project.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "d8j0ntlcm91z4.cloudfront.net",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
