import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'
import { configureDevServer } from './devServer.js'

// The preview is a regular consumer of the package: it imports everything from 'wave-ui-kit'.
// That import is resolved to the library source, so component edits show up live
// without rebuilding library/dist.
const librarySource = fileURLToPath(new URL('../library/src/library.ts', import.meta.url))

export default defineConfig({
  plugins: [
    vue(),
    { name: 'wave-ui-lan', apply: 'serve', configureServer: configureDevServer },
  ],
  server: { host: '127.0.0.1', port: 5273, strictPort: true, open: '/ui-pack' },
  preview: { host: '127.0.0.1', port: 5273, strictPort: true },
  resolve: {
    alias: [{ find: /^wave-ui-kit$/, replacement: librarySource }],
  },
})
