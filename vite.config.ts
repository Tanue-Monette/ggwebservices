import path from 'node:path'
import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

// https://vite.dev/config/
export default defineConfig({
  envPrefix: [
    'CONTACT_',
    'API_URL',
    'MAP_LAT',
    'MAP_LNG',
    'SUPABASE_URL',
    'SUPABASE_ANON_KEY',
    'PAYPAL_CLIENT_ID',
    'PAYPAL_SANDBOX',
    'PAYPAL_REGION',
  ],
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
