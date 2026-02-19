"use client";

import React from "react";
import Providers from "./providers";
import { WalletMultiButton, useWalletModal } from "@solana/wallet-adapter-react-ui";
import { useWallet } from "@solana/wallet-adapter-react";

function AutoConnect() {
  const { setVisible } = useWalletModal();
  const { connected } = useWallet();

  React.useEffect(() => {
    // Auto-open modal hanya kalau belum connect
    if (!connected) {
      // sedikit delay biar UI siap
      const t = setTimeout(() => setVisible(true), 250);
      return () => clearTimeout(t);
    }
  }, [connected, setVisible]);

  return null;
}

export default function Page() {
  return (
    <Providers>
      <main style={styles.wrap}>
        <div style={styles.card}>
          <AutoConnect />
          <div style={styles.title}>Connect Wallet</div>
          <div style={styles.sub}>
            Phantom popup will appear. If it doesn’t, click the button below.
          </div>

          <div style={{ marginTop: 14 }}>
            <WalletMultiButton />
          </div>
        </div>
      </main>
    </Providers>
  );
}

const styles: Record<string, React.CSSProperties> = {
  wrap: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "transparent",
    padding: 16,
  },
  card: {
    width: "min(520px, 100%)",
    borderRadius: 18,
    padding: 18,
    background: "rgba(15, 18, 35, 0.75)",
    border: "1px solid rgba(130, 140, 255, 0.25)",
    boxShadow: "0 20px 60px rgba(0,0,0,0.35)",
    backdropFilter: "blur(10px)",
  },
  title: { fontSize: 18, fontWeight: 700, color: "white" },
  sub: { marginTop: 6, fontSize: 13, lineHeight: 1.5, color: "rgba(255,255,255,0.72)" },
};
