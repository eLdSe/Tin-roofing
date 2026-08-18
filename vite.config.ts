import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

const root = import.meta.dirname

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@app': path.resolve(root, './src/app'),
      '@pages': path.resolve(root, './src/pages'),
      '@widgets': path.resolve(root, './src/widgets'),
      '@features': path.resolve(root, './src/features'),
      '@entities': path.resolve(root, './src/entities'),
      '@shared': path.resolve(root, './src/shared'),
    },
  },
})
