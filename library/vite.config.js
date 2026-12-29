import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

/** Builds the installable package into dist/: ES and CJS bundles plus one style.css. */
export default defineConfig({
  plugins: [vue()],
  build: {
    lib: {
      entry: 'src/library.ts',
      name: 'WaveUiKit',
      formats: ['es', 'cjs'],
      fileName: (format) => `wave-ui-kit.${format === 'es' ? 'js' : 'cjs'}`,
      cssFileName: 'style',
    },
    rollupOptions: {
      // A consuming project provides one shared Vue runtime and icon package.
      external: ['vue', '@lucide/vue'],
    },
  },
})
