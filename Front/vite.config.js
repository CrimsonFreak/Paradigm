import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  css: {
    preprocessorOptions: {
      sass: {
        silenceDeprecations: ["legacy-js-api"],
        api: 'modern',
      },
    }
  },
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        dir: "../Back/dist"
      }
    }
  }
})
