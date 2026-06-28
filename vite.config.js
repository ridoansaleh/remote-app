import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import federation from '@originjs/vite-plugin-federation'

export default defineConfig({
  plugins: [
    vue(),
    federation({
      name: 'remote_app',
      filename: 'remoteEntry.js',
      exposes: {
        './mount': './src/mount.js'
      },
      shared: ['vue', 'vue-router']
    })
  ],
  build: {
    target: 'esnext'
  },
  server: {
    port: 5001
  },
  preview: {
    port: 5001
  }
})
