import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { ROUTE_SEO, applySeoToHtml } from './src/data/seoConfig.js';

function upseraSeoPrerenderPlugin() {
  return {
    name: 'upsera-seo-prerender',
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        const reqPath = ctx?.originalUrl || ctx?.path || '/';
        return applySeoToHtml(html, reqPath);
      }
    },
    closeBundle() {
      const distDir = path.resolve(process.cwd(), 'dist');
      const rootHtmlPath = path.join(distDir, 'index.html');
      if (!fs.existsSync(rootHtmlPath)) return;

      const baseHtml = fs.readFileSync(rootHtmlPath, 'utf8');
      for (const routePath of Object.keys(ROUTE_SEO)) {
        const routeHtml = applySeoToHtml(baseHtml, routePath);
        if (routePath === '/') {
          fs.writeFileSync(rootHtmlPath, routeHtml, 'utf8');
          continue;
        }
        const subDir = path.join(distDir, routePath.replace(/^\/+|\/+$/g, ''));
        fs.mkdirSync(subDir, { recursive: true });
        fs.writeFileSync(path.join(subDir, 'index.html'), routeHtml, 'utf8');
      }
    }
  };
}

export default defineConfig({
  plugins: [
    tailwindcss(),
    react(),
    upseraSeoPrerenderPlugin()
  ],
  server: {
    port: 5174
  }
});
