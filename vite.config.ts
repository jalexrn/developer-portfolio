import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],

  server: {
    port: 3001,
    open: true,
    host: "localhost",
    strictPort: true,
  },

  preview: {
    port: 3000,
    strictPort: true
  },

  resolve: {
    alias: {
      '@': import.meta.dirname + '/src',
    },
  },

  build: {
    outDir: 'dist',
    sourcemap: false,
    assetsDir: 'assets',
  }
})
