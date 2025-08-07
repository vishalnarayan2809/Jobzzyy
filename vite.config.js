import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import netlifyRedirects from './src/utils/netlify-redirects'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), netlifyRedirects()],
  server: {
    proxy: {
      '/api': {
        target: 'https://serpapi.com',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          three: ['three', '@react-three/fiber'],
          animation: ['framer-motion', 'motion', 'lottie-react'],
          utils: ['axios', 'uuid', 'dompurify']
        }
      }
    },
    chunkSizeWarningLimit: 1000,
    sourcemap: false,
    minify: 'esbuild',
    target: 'es2015'
  },
  preview: {
    port: 4173,
    strictPort: true,
  }
})