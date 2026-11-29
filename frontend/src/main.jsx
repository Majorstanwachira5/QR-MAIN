import React, { useMemo } from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

// Polyfills MUST exist before the WalletConnect-based Trust adapter loads
import { Buffer } from "buffer";
import process from "process/browser";
window.Buffer = Buffer;
window.process = process;
window.global = window;

import { WalletProvider } from "@tronweb3/tronwallet-adapter-react-hooks";
import { TronLinkAdapter, TrustAdapter } from "@tronweb3/tronwallet-adapters";

function Root() {
  const adapters = useMemo(
    () => [
      new TronLinkAdapter({ openUrlWhenWalletNotFound: false }),
      new TrustAdapter({ openAppWithDeeplink: true }), // opens the native app
    ],
    []
  );
  return (
    <WalletProvider adapters={adapters} autoConnect={false}>
      <App />
    </WalletProvider>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode><Root /></React.StrictMode>
);