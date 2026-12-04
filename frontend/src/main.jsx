import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

// Optional: Keep polyfills ONLY if your bundler throws a "Buffer is not defined" error.
// If you are using Vite, you usually don't need this for WalletConnect v2.
import { Buffer } from "buffer";
window.Buffer = Buffer;

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);