import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin the Turbopack root to this project. Without it, Next walks up looking
  // for a lockfile and can latch onto one in a parent/home directory.
  turbopack: {
    root: path.resolve(import.meta.dirname),
  },

  agentRules: false,

  images: {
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
