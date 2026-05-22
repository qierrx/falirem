import path from "path";
import { fileURLToPath } from "url";
import { createRequire } from "module";

const require = createRequire(import.meta.url);
const { loadEnvConfig } = require("@next/env");

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

// .env.local her zaman proje kökünden yüklensin
loadEnvConfig(projectRoot);

/** @type {import('next').NextConfig} */
const nextConfig = {
  serverExternalPackages: ["@google/genai"],
  turbopack: {
    root: projectRoot,
  },
};

export default nextConfig;
