import { defineConfig } from 'vite'

// The home page (index.html) loads src/main.js, with its content in src/data.js.
// Blog pages are plain static HTML, built as extra Vite entry points so they get real, crawlable URLs.
export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        blog: 'blog/index.html',
        'blog-langgraph': 'blog/langgraph-fastapi-ai-agent-sse/index.html',
        'blog-django-perf': 'blog/django-rest-api-performance-checklist/index.html',
        'blog-hire': 'blog/hire-freelance-django-developer/index.html',
      },
    },
  },
})
