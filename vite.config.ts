import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  // Data is stored per address, so the port must never change on its own.
  server: { port: 5173, strictPort: true },
})
