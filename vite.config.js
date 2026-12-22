import { svelte } from '@sveltejs/vite-plugin-svelte'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [svelte()],
  build: {
    rollupOptions: {
      input: {
        index: 'index.html',
        counter: 'counter.html',
        say_hello: 'say-hello.html',
        global_counter: 'global-counter.html',
      }
    }
  }
})
