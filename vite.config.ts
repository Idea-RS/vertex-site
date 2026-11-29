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
      // the home shell, and the analytics the other pages (plain HTML in public/) load under a fixed name
      input: { main: path.resolve(__dirname, 'index.html'), 'site-analytics': path.resolve(__dirname, 'src/site-analytics.ts') },
      output: { entryFileNames: (c) => (c.name === 'site-analytics' ? 'assets/site-analytics.js' : 'assets/[name]-[hash].js') },
    },
  },
});
