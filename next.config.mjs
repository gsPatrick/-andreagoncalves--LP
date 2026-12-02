/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Página só com arquivos prontos: sem servidor do Next no ar (evita as falhas
  // de servidor da versão 14, inclusive a do otimizador de imagens).
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
