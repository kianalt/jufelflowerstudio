import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  // Pin the workspace root: without this Next.js walks up to a lockfile in
  // the parent home directory and pulls in an unrelated project's implicit
  // @types, breaking the build's type-check step.
  turbopack: {
    root: path.resolve(__dirname),
  },
};

export default nextConfig;
