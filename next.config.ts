import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pastas separadas: rodar um build não derruba o "npm run dev" aberto.
  distDir: process.env.NODE_ENV === "development" ? ".next-dev" : ".next",
  poweredByHeader: false,
  redirects: async () => [
    // Endereços da versão anterior do site
    { source: "/demos/:path*", destination: "/#projetos", permanent: true },
    // Temporário: o blog pode voltar um dia
    { source: "/blog/:path*", destination: "/", permanent: false },
  ],
  headers: async () => [
    {
      source: "/projetos/:path*",
      headers: [{ key: "Cache-Control", value: "public, max-age=2592000" }],
    },
  ],
};

export default nextConfig;
