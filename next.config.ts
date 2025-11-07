/** @type {import('next').NextConfig} */
const nextConfig = {
  // Configuration de base
  output: 'standalone', // Recommandé pour Vercel
  // Désactiver le linting pendant le build (optionnel)
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
}

module.exports = nextConfig