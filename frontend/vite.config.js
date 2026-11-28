import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'

const packagePath = (name) => fileURLToPath(new URL(`./node_modules/${name}/`, import.meta.url))

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: [
      { find: /^node:(.*)$/, replacement: '$1' },
      { find: /^vite-plugin-node-polyfills\/shims\/buffer$/, replacement: `${packagePath('vite-plugin-node-polyfills')}shims/buffer/dist/index.js` },
      { find: /^vite-plugin-node-polyfills\/shims\/process$/, replacement: `${packagePath('vite-plugin-node-polyfills')}shims/process/dist/index.js` },
      { find: /^vite-plugin-node-polyfills\/shims\/global$/, replacement: `${packagePath('vite-plugin-node-polyfills')}shims/global/dist/index.js` },
      { find: /^buffer$/, replacement: `${packagePath('buffer')}index.js` },
      { find: /^process$/, replacement: `${packagePath('process')}browser.js` },
      { find: /^stream$/, replacement: `${packagePath('stream-browserify')}index.js` },
      { find: /^util$/, replacement: `${packagePath('util')}util.js` },
      { find: /^events$/, replacement: `${packagePath('events')}events.js` },
      { find: /^crypto$/, replacement: `${packagePath('crypto-browserify')}index.js` },
      { find: /^assert$/, replacement: `${packagePath('assert')}assert.js` },
      { find: /^url$/, replacement: `${packagePath('url')}url.js` },
      { find: /^path$/, replacement: `${packagePath('path-browserify')}index.js` },
      { find: /^os$/, replacement: `${packagePath('os-browserify')}browser.js` },
      { find: /^http$/, replacement: `${packagePath('stream-http')}index.js` },
      { find: /^https$/, replacement: `${packagePath('https-browserify')}index.js` },
      { find: /^zlib$/, replacement: `${packagePath('browserify-zlib')}lib/index.js` },
      { find: /^string_decoder$/, replacement: `${packagePath('string_decoder')}lib/string_decoder.js` },
      { find: /^timers$/, replacement: `${packagePath('timers-browserify')}main.js` },
      { find: /^tty$/, replacement: `${packagePath('tty-browserify')}index.js` },
      { find: /^vm$/, replacement: `${packagePath('vm-browserify')}index.js` },
      { find: /^punycode$/, replacement: `${packagePath('punycode')}punycode.js` },
      { find: /^querystring$/, replacement: `${packagePath('querystring-es3')}index.js` }
    ]
  },
  define: {
    'process.env': {},
    global: 'globalThis'
  },
  optimizeDeps: {
    include: ['buffer', 'process', '@reown/appkit', '@reown/appkit-adapter-tron'],
    esbuildOptions: {
      define: { global: 'globalThis' }
    }
  }
})