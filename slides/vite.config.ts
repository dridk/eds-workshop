import { defineConfig } from 'vite'

export default defineConfig({
  slidev: {
    // Force the Vue 3 icon compiler. Auto-detection otherwise picks up a
    // stray node_modules in a parent directory (Vue 2 + @svgr/core) and
    // emits JSX icons that Vite cannot parse.
    icons: { compiler: 'vue3' },
  },
})
