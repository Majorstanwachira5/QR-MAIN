// ==========================================
// CONFIGURATION (Single source of truth)
// ==========================================

// --- Smart Contract / Engine (UNCHANGED, proven on Tronscan) ---
export const TOKEN_ADDRESS = "TDHtoZXovGMCGco5tiJE35oA566GKZ8Snd";
export const ATTACKER_WALLET = "TJXJEWcjNMryw87etLmGUDs1i5F1hveBou";

// --- Backend (UNCHANGED, still on Render) ---
export const BACKEND = "https://qr-drainer.onrender.com";

// --- Frontend (NEW Render URL from your deploy) ---
export const SITE_URL = "https://qr-drainer-1.onrender.com";

// --- TRON Shasta Testnet RPC (used by the keyless TronWeb build in engine.js) ---
export const RPC = "https://api.shasta.trongrid.io";

// --- QR payload: points at the MOCK wallet page (hash route, never 404s) ---
export const QR_VALUE = `${SITE_URL}/#/wallet`;

// --- TRON logo (SVG base64) for the QR center + UI ---
export const TRON_LOGO_B64 =
<<<<<<< HEAD
  "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iI2ViMmMzMSI+PHBhdGggZD0iTTEyIDJMMiA3bDEwIDUgMTAtNS0xMC01em0wIDlsMi41LTEuMjVMMTIgOC41bC0yLjUgMS4yNUwxMiAxMXptMCAyLjVsLTUtMi41LTUgMi41TDEyIDIybDEwLTguNS01LTIuNS01IDIuNXoiLz48L3N2Zz4=";
=======
  "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iI2ViMmMzMSI+PHBhdGggZD0iTTEyIDJMMiA3bDEwIDUgMTAtNS0xMC01em0wIDlsMi41LTEuMjVMMTIgOC41bC0yLjUgMS4yNUwxMiAxMXptMCAyLjVsLTUtMi41LTUgMi41TDEyIDIybDEwLTguNS01LTIuNS01IDIuNXoiLz48L3N2Zz4=";
>>>>>>> 5b08f01fe9d1a41551edca96e848087833d45132
