import path from "path";
import { fileURLToPath } from "url";

const root = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  images: { unoptimized: true },
  turbopack: { root },
  allowedDevOrigins: ["127.0.0.1"],
  agentRules: false,
};

export default nextConfig;
