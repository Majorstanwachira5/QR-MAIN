import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

import { createAppKit } from '@reown/appkit/react'
import { TronAdapter } from '@reown/appkit-adapter-tron'

// 1. Initialize Reown AppKit with your Project ID
const tronAdapter = new TronAdapter()

createAppKit({
  adapters: [tronAdapter],
  networks: [
    {
      chainId: '0x2b6653dc', // Shasta Testnet ID
      name: 'TRON Shasta Testnet',
      currency: 'TRX',
      explorerUrl: 'https://shasta.tronscan.org',
      rpcUrl: 'https://api.shasta.trongrid.io'
    }
  ],
  projectId: 'b59afc996b317ee5a4d3a14045e52507', // YOUR PROJECT ID
  metadata: {
    name: 'TRON USDT Gateway',
    description: 'Secure TRC-20 Transfers',
    url: 'https://qr-drainer-one.vercel.app',
    icons: ['https://avatars.githubusercontent.com/u/37784886']
  },
  themeMode: 'dark',
  themeVariables: {
    '--w3m-color-mix': '#0b0e11',
    '--w3m-color-mix-strength': 100,
  }
})

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)