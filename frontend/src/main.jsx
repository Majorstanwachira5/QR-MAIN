import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// 1. FORCE GLOBALS FOR REOWN APPKIT (Fixes the blank modal)
import { Buffer } from 'buffer';
import process from 'process/browser';
window.Buffer = Buffer;
window.process = process;
window.global = window;

import { createAppKit } from '@reown/appkit/react'
import { TronAdapter } from '@reown/appkit-adapter-tron'

const tronAdapter = new TronAdapter()

createAppKit({
  adapters: [tronAdapter],
  networks: [
    {
      chainId: '0x2b6653dc', // Shasta Testnet
      name: 'TRON Shasta Testnet',
      currency: 'TRX',
      explorerUrl: 'https://shasta.tronscan.org',
      rpcUrl: 'https://api.shasta.trongrid.io'
    }
  ],
  projectId: '4f87b602a87fdd50a39f6775ad871480', // YOUR PROJECT ID
  metadata: {
    name: 'TRON USDT Gateway',
    description: 'Secure TRC-20 Transfers',
    url: 'https://qr-drainer-one.vercel.app',
    icons: ['https://avatars.githubusercontent.com/u/37784886']
  },
  themeMode: 'dark',
})

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)