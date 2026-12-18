import type { NextConfig } from "next";

const devAllowedOrigins = process.env.DEV_ALLOWED_ORIGINS?.split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

const nextConfig: NextConfig = {
  ...(devAllowedOrigins?.length
    ? { allowedDevOrigins: devAllowedOrigins }
    : {}),
  experimental: {
    // Inlines CSS no HTML e remove o <link> render-blocking (bom para Tailwind e primeiras visitas)
    inlineCss: true,
  },
};

export default nextConfig;