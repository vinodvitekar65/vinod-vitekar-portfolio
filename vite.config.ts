import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: process.env.GITHUB_REPOSITORY ? `/${process.env.GITHUB_REPOSITORY.split('/')[1]}/` : '/',
  plugins: [react()],
  server: {
    port: 3003,
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'three-core': ['three'],
          'r3f-vendor': ['@react-three/fiber'],
          'drei-vendor': ['@react-three/drei'],
          'motion-vendor': ['framer-motion'],
          'ui-vendor': ['lucide-react'],
        },
      },
    },
  },
})
