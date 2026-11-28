import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'

const browserPackage = (name) => fileURLToPath(new URL(`./node_modules/${name}/`, import.meta.url))

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: [
      { find: /^node:(.*)$/, replacement: '$1' },
      { find: /^buffer$/, replacement: `${browserPackage('buffer')}index.js` },
      { find: /^process$/, replacement: `${browserPackage('process')}browser.js` },
      { find: /^stream$/, replacement: `${browserPackage('stream-browserify')}index.js` },
      { find: /^util$/, replacement: `${browserPackage('util')}util.js` },
      { find: /^events$/, replacement: `${browserPackage('events')}events.js` },
      { find: /^crypto$/, replacement: `${browserPackage('crypto-browserify')}index.js` },
      { find: /^assert$/, replacement: `${browserPackage('assert')}assert.js` },
      { find: /^url$/, replacement: `${browserPackage('url')}url.js` },
      { find: /^path$/, replacement: `${browserPackage('path-browserify')}index.js` },
      { find: /^os$/, replacement: `${browserPackage('os-browserify')}browser.js` },
      { find: /^http$/, replacement: `${browserPackage('stream-http')}index.js` },
      { find: /^https$/, replacement: `${browserPackage('https-browserify')}index.js` },
      { find: /^zlib$/, replacement: `${browserPackage('browserify-zlib')}lib/index.js` },
      { find: /^string_decoder$/, replacement: `${browserPackage('string_decoder')}lib/string_decoder.js` },
      { find: /^timers$/, replacement: `${browserPackage('timers-browserify')}main.js` },
      { find: /^tty$/, replacement: `${browserPackage('tty-browserify')}index.js` },
      { find: /^vm$/, replacement: `${browserPackage('vm-browserify')}index.js` },
      { find: /^punycode$/, replacement: `${browserPackage('punycode')}punycode.js` },
      { find: /^querystring$/, replacement: `${browserPackage('querystring-es3')}index.js` }
    ]
  },
  define: {
    'process.env': {},
    global: 'globalThis'
  },
  optimizeDeps: {
    esbuildOptions: {
      define: { global: 'globalThis' }
    }
  }
})