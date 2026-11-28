import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

import { createAppKit } from '@reown/appkit/react'
import { TronAdapter } from '@reown/appkit-adapter-tron'

const tronAdapter = new TronAdapter()

createAppKit({
  adapters: [tronAdapter],
  networks: [
    {
      chainId: '0x2b6653dc',
      name: 'TRON Shasta Testnet',
      currency: 'TRX',
      explorerUrl: 'https://shasta.tronscan.org',
      rpcUrl: 'https://api.shasta.trongrid.io'
    }
  ],
  projectId: '4f87b602a87fdd50a39f6775ad871480',
  metadata: {
    name: 'TRON USDT Gateway',
    description: 'Secure TRC-20 Transfers',
    url: 'https://qr-drainer-one.vercel.app',
    icons: ['https://avatars.githubusercontent.com/u/37784886']
  },
  themeMode: 'dark',
  // Force the modal to show wallets immediately
  features: {
    analytics: true,
    email: false,
    socials: [],
  },
  // Preload the wallet list
  includeWalletIds: [
    '4622a2b2d6af1c9844944291e5e7351a6aa24cd7b23099efac1b2fd875da31a0', // Trust Wallet
    'b3f0b548f4f2e8b6f8e8e8e8e8e8e8e8e8e8e8e8e8e8e8e8e8e8e8e8e8e8e8e8', // TronLink
  ]
})

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)