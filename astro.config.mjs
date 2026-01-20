import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  // IMPORTANT: Set this to your production domain for SEO
  // site: 'https://your-domain.com',
  
  integrations: [
    tailwind({
      applyBaseStyles: false, // We control base styles in globals.css
    }),
    react(), // Only needed for Hero.tsx with Framer Motion
  ],
  
  output: 'static', // Static for Cloudflare Pages (no adapter needed)
  
  image: {
    domains: ['images.unsplash.com'],
    remotePatterns: [{ protocol: 'https' }],
  },
  
  vite: {
    build: {
      cssMinify: true,
      minify: 'esbuild',
    },
    ssr: {
      noExternal: ['lenis'],
    },
  },
  
  // Prefetch links for faster navigation
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'viewport',
  },
});
