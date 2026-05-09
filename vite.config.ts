import { defineConfig } from 'vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import tsconfigPaths from 'vite-tsconfig-paths'
import { nitro } from 'nitro/vite'

// Configure TanStack Start for Vercel deployment with Nitro
export default defineConfig({
  base: '/',
  plugins: [
    tanstackStart(),
    nitro(),
    tailwindcss(),
    tsconfigPaths(),
    viteReact(),
  ],
  build: {
    outDir: '.output',
  },
})
