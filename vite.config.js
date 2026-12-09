import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // The embedded Sanity Studio (/studio) is one large chunk by nature.
    // It is lazy-loaded, so site visitors never download it.
    chunkSizeWarningLimit: 6000,
  },
})
