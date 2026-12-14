import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: 'vendor-react', test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/, priority: 30 },
            { name: 'vendor-gsap', test: /node_modules[\\/]gsap[\\/]/, priority: 20 },
            { name: 'vendor-ogl', test: /node_modules[\\/]ogl[\\/]/, priority: 10 },
          ],
        },
      },
    },
  },
})
