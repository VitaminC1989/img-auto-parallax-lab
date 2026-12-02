import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { depthMaps } from 'img-auto-parallax/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    depthMaps({
      include: 'public/photos/*.jpg',
      model: 'depth-anything',
      resolution: 518,
    }),
  ],
  optimizeDeps: {
    exclude: ['img-auto-parallax', 'onnxruntime-web'],
  },
  server: {
    host: 'localhost',
    port: 5178,
  },
  build: {
    target: 'es2022',
  },
})
