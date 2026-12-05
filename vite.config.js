import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import fs from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = fileURLToPath(new URL('.', import.meta.url))

function seoPagesPlugin() {
  const sections = ['services', 'products', 'about', 'careers', 'contact', 'metamorphosys']
  const templateFor = (slug) => (slug === 'metamorphosys' ? 'products' : slug)

  return {
    name: 'guardian-seo-aeo-pages',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = req.url.split('?')[0]
        const matched = sections.find((s) => url === `/${s}` || url === `/${s}/`)
        if (matched && req.headers.accept?.includes('text/html')) {
          const filePath = resolve(__dirname, 'pages', `${templateFor(matched)}/index.html`)
          if (fs.existsSync(filePath)) {
            const raw = fs.readFileSync(filePath, 'utf-8')
            server
              .transformIndexHtml(req.url, raw)
              .then((html) => {
                res.setHeader('Content-Type', 'text/html; charset=utf-8')
                res.end(html)
              })
              .catch(next)
            return
          }
        }
        next()
      })
    },
    closeBundle() {
      const distDir = resolve(__dirname, 'dist')
      const mainHtmlPath = resolve(distDir, 'index.html')
      if (!fs.existsSync(mainHtmlPath)) return

      const indexHtml = fs.readFileSync(mainHtmlPath, 'utf-8')
      const scriptTags = indexHtml.match(/<script type="module"[^>]*>[\s\S]*?<\/script>/gi) || []
      const styleTags = indexHtml.match(/<link rel="stylesheet"[^>]*>/gi) || []
      const assetsBlock = [...styleTags, ...scriptTags].join('\n    ')

      for (const section of sections) {
        const srcPath = resolve(__dirname, 'pages', `${templateFor(section)}/index.html`)
        if (!fs.existsSync(srcPath)) continue
        const srcHtml = fs.readFileSync(srcPath, 'utf-8')
        const outHtml = srcHtml.replace(
          /<script type="module" src="\/src\/main\.jsx"><\/script>/i,
          assetsBlock
        )
        const targetDir = resolve(distDir, section)
        fs.mkdirSync(targetDir, { recursive: true })
        fs.writeFileSync(resolve(targetDir, 'index.html'), outHtml, 'utf-8')
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), seoPagesPlugin()],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
    },
  },
  server: {
    allowedHosts: [
      '.ngrok-free.dev',
      '.ngrok-free.app',
      '.ngrok.io',
    ],
  },
})