import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { resolve } from 'path';
import { readFileSync, writeFileSync } from 'fs';

// Plugin to transform and copy index.html to dist
const copyIndexHtml = () => ({
  name: 'copy-index-html',
  writeBundle() {
    // Read the HTML file
    const html = readFileSync(resolve(__dirname, 'index.html'), 'utf-8');
    // Replace the development script with production bundle
    const transformed = html.replace(
      /<script type="module" src="\/src\/web-components\.ts"><\/script>/,
      '<script src="./index.umd.js"></script>'
    );
    // Write the transformed HTML to dist
    writeFileSync(resolve(__dirname, 'dist/index.html'), transformed);
  },
});

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), copyIndexHtml()],
  define: {
    'process.env.NODE_ENV': JSON.stringify('production'),
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, './src'),
    },
  },
  build: {
    lib: {
      formats: ['es', 'umd'],
      entry: resolve(__dirname, 'src/web-components.ts'),
      name: 'index',
      fileName: (format) => `index.${format}.js`,
    },

    rollupOptions: {
      // React is bundled for standalone usage
      output: {
        globals: {
          react: 'React',
          'react-dom': 'ReactDOM',
        },
      },
    },
  },
});
