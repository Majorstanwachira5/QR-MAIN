import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { nodePolyfills } from 'vite-plugin-node-polyfills'

export default defineConfig({
  plugins: [
    react(),
    nodePolyfills({
      include: ['buffer', 'process', 'stream', 'util', 'events'],
      globals: { 
        Buffer: true, 
        global: true, 
        process: true 
      },
      protocolImports: true,
    })
  ],
  define: {
    'process.env': {},
    global: 'globalThis'
  },
  optimizeDeps: {
    include: ['buffer', 'process', '@reown/appkit', '@reown/appkit-adapter-tron'],
    esbuildOptions: {
      define: { global: 'globalThis' }
    }
  },
  build: {
    commonjsOptions: {
      include: [/buffer/, /process/, /node_modules/],
    },
  }
})