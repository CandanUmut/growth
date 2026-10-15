import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { readFileSync, readdirSync } from 'node:fs'
import { createHash } from 'node:crypto'

// Emits sw.js into the build with the list of files to cache for offline use.
// The cache version is a hash of every output file, so each deploy that
// changes anything gets a fresh cache and the old one is deleted.
function serviceWorker(): Plugin {
  return {
    name: 'service-worker',
    apply: 'build',
    generateBundle(_options, bundle) {
      const publicFiles = readdirSync('public').filter((f) => !f.startsWith('.') && !['robots.txt', 'sitemap.xml', 'og-image.png'].includes(f))
      const files = ['./', ...Object.keys(bundle).map((f) => `./${f}`), ...publicFiles.map((f) => `./${f}`)]
      const hash = createHash('sha256')
      for (const [name, item] of Object.entries(bundle)) {
        hash.update(name)
        hash.update(item.type === 'chunk' ? item.code : item.source)
      }
      for (const f of publicFiles) hash.update(readFileSync(`public/${f}`))
      hash.update(readFileSync('index.html'))
      const template = readFileSync('src/sw.template.js', 'utf8')
      this.emitFile({
        type: 'asset',
        fileName: 'sw.js',
        source: template
          .replace('__VERSION__', JSON.stringify(hash.digest('hex').slice(0, 12)))
          .replace('__PRECACHE__', JSON.stringify(files)),
      })
    },
  }
}

// https://vitejs.dev/config/
export default defineConfig({
  base: '/growth/',
  plugins: [react(), serviceWorker()],
  resolve: {
    alias: {
      '@': '/src',
    },
  },
})
