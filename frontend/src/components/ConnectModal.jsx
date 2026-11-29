import React from "react";
import { useWallet } from "@tronweb3/tronwallet-adapter-react-hooks";

export function ConnectModal({ open, onClose }) {
  const { wallets, select, connect, connecting } = useWallet();
  if (!open) return null;

  const pick = async (name) => {
    select(name);                 // documented: select(adapterName)
    try { await connect(); } catch (e) { console.error(e); }
    onClose();
  };

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, padding: 20 }}>
      <div style={{ background: "#181a20", borderRadius: 20, padding: 24, width: "100%", maxWidth: 400 }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20 }}>
          <h3 style={{ margin: 0, color: "#eaecef" }}>All Wallets</h3>
          <button onClick={onClose} style={{ background: "none", border: "none", color: "#848e9c", fontSize: 26, cursor: "pointer" }}>×</button>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 14 }}>
          {wallets.map((w) => (
            <button key={w.adapter.name} onClick={() => pick(w.adapter.name)} disabled={connecting}
              style={{ background: "#0b0e11", border: "1px solid #2b3139", borderRadius: 14, padding: 16, cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
              {w.adapter.icon ? <img src={w.adapter.icon} alt="" style={{ width: 44, height: 44, borderRadius: 10 }} /> : <div style={{ width: 44, height: 44, borderRadius: 10, background: "#3375bb" }} />}
              <span style={{ color: "#eaecef", fontSize: 14, fontWeight: 600 }}>{w.adapter.name}</span>
            </button>
          ))}
        </div>
        <p style={{ color: "#848e9c", fontSize: 12, textAlign: "center", marginTop: 18 }}>Selecting opens the wallet app on your device.</p>
      </div>
    </div>
  );
}