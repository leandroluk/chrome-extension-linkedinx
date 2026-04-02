import {crx} from '@crxjs/vite-plugin'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import {defineConfig} from 'vite'
import manifest from './manifest.config'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    crx({manifest}),
    {
      name: 'inject-reflect-metadata',
      enforce: 'pre',
      transform(code: string, id: string) {
        if (id.includes('tsyringe/dist')) {
          return `import 'reflect-metadata';\n${code}`;
        }
      }
    },
    {
      name: 'fix-crx-invalid-url-bug',
      enforce: 'post',
      renderChunk(code: string) {
        return code
          .replace(/"chrome-extension:\/\/invalid\/"/g, '("chrome-extension://" + chrome.runtime.id + "/")')
          .replace(/'chrome-extension:\/\/invalid\/'/g, '("chrome-extension://" + chrome.runtime.id + "/")');
      }
    }
  ],
  resolve: {alias: {'@': path.resolve(__dirname, 'src')}},
  server: {
    port: 5173,
    strictPort: true,
    hmr: {
      port: 5173,
    },
    origin: 'http://localhost:5173',
  },
})