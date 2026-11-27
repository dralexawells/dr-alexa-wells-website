import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { copyFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { site, pages } from './src/site.js'

export default defineConfig({
  plugins: [vue()],
  ssgOptions: {
    script: 'async',
    formatting: 'minify',
    dirStyle: 'nested',
    // Build a fresh sitemap.xml from src/site.js on every build.
    onFinished() {
      const today = new Date().toISOString().slice(0, 10)
      const urls = pages
        .map(
          (p) =>
            `  <url><loc>${site.url}${p.path === '/' ? '/' : p.path}</loc><lastmod>${today}</lastmod><priority>${p.priority}</priority></url>`,
        )
        .join('\n')
      // Vercel serves dist/404.html for any unknown URL.
      copyFileSync(resolve('dist/404/index.html'), resolve('dist/404.html'))
      writeFileSync(
        resolve('dist/sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      )
    },
  },
})
