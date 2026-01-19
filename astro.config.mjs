import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  integrations: [
    tailwind({
      applyBaseStyles: false, // We'll control base styles
    }),
    react(),
  ],
  output: 'static', // Static for Cloudflare Pages (no adapter needed)
  image: {
    domains: ['images.unsplash.com'],
    remotePatterns: [{ protocol: 'https' }],
  },
  vite: {
    build: {
      cssMinify: true,
      minify: 'esbuild', // Use built-in esbuild minifier
    },
    ssr: {
      noExternal: ['lenis'],
    },
  },
});
