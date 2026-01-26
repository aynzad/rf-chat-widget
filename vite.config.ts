import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { resolve } from 'path';

// Plugin to generate index.html in dist folder
function generateHtmlPlugin(): Plugin {
  return {
    name: 'generate-html',
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'index.html',
        source: `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>RF Chat Widget - Example</title>
    <link rel="stylesheet" href="./rf-chat-widget.css" />
  </head>
  <body>
    <ai-chat-widget initial-message="Welcome! How can I assist you today?"></ai-chat-widget>
    <script src="./index.umd.js"></script>
  </body>
</html>`,
      });
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), generateHtmlPlugin()],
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
