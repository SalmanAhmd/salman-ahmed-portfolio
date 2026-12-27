import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { publishedContent } from './plugins/published-content.ts'

// One timestamp per build, shared by the client and SSR bundles so prerendered
// HTML and the browser render the same dates (see BUILD_DATE in content.ts).
const BUILD_DATE = process.env.BUILD_DATE ?? new Date().toISOString()

export default defineConfig({
  plugins: [publishedContent(), react(), tailwindcss()],
  define: {
    __BUILD_DATE__: JSON.stringify(BUILD_DATE),
  },
  base: '/',
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    reportCompressedSize: false,
    rolldownOptions: {
      output: {
        manualChunks(id) {
          if (/node_modules\/(react|react-dom|scheduler)\//.test(id)) {
            return 'react'
          }
        },
      },
    },
  },
})
