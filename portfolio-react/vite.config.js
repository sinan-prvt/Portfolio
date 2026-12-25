import { readdirSync } from 'node:fs'
import { defineConfig } from 'vite'
import { html } from './src/render.js'
import { homeSchema } from './src/schema.js'

// Every folder in blog/ and services/ with an index.html is its own crawlable page.
const pages = dir => [`${dir}/index.html`, ...readdirSync(dir, { withFileTypes: true })
  .filter(d => d.isDirectory()).map(d => `${dir}/${d.name}/index.html`)]

// Writes the content from src/data.js into index.html, so crawlers that don't run JavaScript see all of it.
const prerender = {
  name: 'prerender-home',
  transformIndexHtml: {
    order: 'pre',
    handler(page, ctx) {
      if (ctx.path !== '/index.html') return
      for (const [id, content] of Object.entries(html)) {
        const slot = new RegExp(`(<(\\w+)[^>]*\\sid="${id}"[^>]*>)[^<]*(</\\2>)`)
        if (!slot.test(page)) throw new Error(`index.html has no empty element with id "${id}"`)
        page = page.replace(slot, (_, open, tag, close) => open + content + close)
      }
      const json = JSON.stringify(homeSchema).replace(/</g, '\\u003c')
      return page.replace('<!--schema-->', () => `<script type="application/ld+json">${json}</script>`)
    },
  },
}

export default defineConfig({
  plugins: [prerender],
  build: { rollupOptions: { input: ['index.html', '404.html', 'web-developer-malappuram/index.html', ...pages('blog'), ...pages('services')] } },
})
