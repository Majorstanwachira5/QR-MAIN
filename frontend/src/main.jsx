import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

// Polyfills for TronWeb in Vite
import { Buffer } from "buffer";
window.Buffer = Buffer;
window.process = { env: {} }; 

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
