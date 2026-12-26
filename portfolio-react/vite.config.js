import { readdirSync } from 'node:fs'
import { defineConfig } from 'vite'
import { html, workHtml, blogHtml, aboutHtml } from './src/render.js'
import { homeSchema, workSchema, aboutSchema } from './src/schema.js'

// Every folder in blog/ and services/ with an index.html is its own crawlable page.
const pages = dir => [`${dir}/index.html`, ...readdirSync(dir, { withFileTypes: true })
  .filter(d => d.isDirectory()).map(d => `${dir}/${d.name}/index.html`)]

// Writes the content from src/data.js into the home, work, about and blog pages, so crawlers that don't run JavaScript see all of it.
const FILL = { '/index.html': [html, homeSchema], '/work/index.html': [workHtml, workSchema], '/about/index.html': [aboutHtml, aboutSchema], '/blog/index.html': [blogHtml] }
const prerender = {
  name: 'prerender-pages',
  transformIndexHtml: {
    order: 'pre',
    handler(page, ctx) {
      if (!FILL[ctx.path]) return
      const [slots, schema] = FILL[ctx.path]
      for (const [id, content] of Object.entries(slots)) {
        const slot = new RegExp(`(<(\\w+)[^>]*\\sid="${id}"[^>]*>)[^<]*(</\\2>)`)
        if (!slot.test(page)) throw new Error(`${ctx.path} has no empty element with id "${id}"`)
        page = page.replace(slot, (_, open, tag, close) => open + content + close)
      }
      if (!schema) return page
      const json = JSON.stringify(schema).replace(/</g, '\\u003c')
      return page.replace('<!--schema-->', () => `<script type="application/ld+json">${json}</script>`)
    },
  },
}

export default defineConfig({
  plugins: [prerender],
  build: { rollupOptions: { input: ['index.html', '404.html', 'work/index.html', 'about/index.html', 'web-developer-malappuram/index.html', ...pages('blog'), ...pages('services')] } },
})
