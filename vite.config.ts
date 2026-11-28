import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

function kridayCleanUrlsPreview(): Plugin {
  return {
    name: 'kriday-clean-urls-preview',
    configurePreviewServer(server) {
      server.middlewares.use((req, res, next) => {
        if (!req.url || req.method !== 'GET') return next();
        const urlObj = new URL(req.url, 'http://localhost');
        let pathname = decodeURIComponent(urlObj.pathname);
        if (pathname.length > 1 && pathname.endsWith('/')) {
          pathname = pathname.slice(0, -1);
        }

        const distDir = path.resolve(server.config.root, server.config.build.outDir);
        const accept = String(req.headers.accept ?? '').toLowerCase();
        const prefersMarkdown =
          accept.includes('text/markdown') &&
          !pathname.startsWith('/assets/') &&
          !pathname.startsWith('/images/') &&
          !/\.[a-z0-9]+$/i.test(pathname);

        if (prefersMarkdown) {
          const mdCandidate =
            pathname === '/'
              ? path.join(distDir, 'index.md')
              : path.join(distDir, pathname.replace(/^\/+/, ''), 'index.md');
          const resolvedMd = fs.existsSync(mdCandidate)
            ? mdCandidate
            : path.join(distDir, '404.md');
          if (fs.existsSync(resolvedMd)) {
            res.statusCode = resolvedMd.endsWith('404.md') ? 404 : 200;
            res.setHeader('Content-Type', 'text/markdown; charset=utf-8');
            res.setHeader('Vary', 'Accept');
            res.end(fs.readFileSync(resolvedMd, 'utf8'));
            return;
          }
        }

        if (pathname === '/' || /\.[a-z0-9]+$/i.test(pathname)) {
          return next();
        }

        const routeHtml = path.join(distDir, pathname.replace(/^\/+/, ''), 'index.html');
        if (fs.existsSync(routeHtml)) {
          res.statusCode = 200;
          res.setHeader('Content-Type', 'text/html; charset=utf-8');
          res.setHeader('Vary', 'Accept');
          res.end(fs.readFileSync(routeHtml, 'utf8'));
          return;
        }

        const notFoundHtml = path.join(distDir, '404.html');
        if (fs.existsSync(notFoundHtml)) {
          res.statusCode = 404;
          res.setHeader('Content-Type', 'text/html; charset=utf-8');
          res.setHeader('Vary', 'Accept');
          res.end(fs.readFileSync(notFoundHtml, 'utf8'));
          return;
        }

        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), kridayCleanUrlsPreview()],
});
