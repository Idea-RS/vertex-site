import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'path';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // the PostHog project key keeps the name it has on the app (NEXT_PUBLIC_POSTHOG_KEY); VITE_ is Vite's own prefix
  envPrefix: ['VITE_', 'NEXT_PUBLIC_POSTHOG_KEY'],
  resolve: {
    alias: {
      '@designcodeio/threeui/style.css': path.resolve(__dirname, 'src/shaders/threeui.css'),
      '@designcodeio/threeui': path.resolve(__dirname, 'src/shaders/landing-pages/LandingPages.tsx'),
      '@': path.resolve(__dirname, 'src'),
    },
  },
  server: {
    port: 3000,
    open: false,
  },
  build: {
    rollupOptions: {
      // the five pages (each its own entry in src/pages/), and the analytics the FLIP pages (plain HTML in public/)
      // load under a fixed name
      input: {
        main: path.resolve(__dirname, 'index.html'),
        product: path.resolve(__dirname, 'product/index.html'),
        manufacturing: path.resolve(__dirname, 'manufacturing/index.html'),
        security: path.resolve(__dirname, 'security/index.html'),
        company: path.resolve(__dirname, 'company/index.html'),
        'site-analytics': path.resolve(__dirname, 'src/site-analytics.ts'),
      },
      output: { entryFileNames: (c) => (c.name === 'site-analytics' ? 'assets/site-analytics.js' : 'assets/[name]-[hash].js') },
    },
  },
});
