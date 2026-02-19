"use client";

import Providers from "./providers";
import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";

export default function Page() {
  return (
    <Providers>
      <main style={styles.wrap}>
        <div style={styles.card}>
          <div style={styles.title}>Connect Wallet</div>
          <div style={styles.sub}>
            Connect with Phantom or Solflare. Your keys stay in your wallet.
          </div>

          <div style={{ marginTop: 14 }}>
            <WalletMultiButton />
          </div>

          <div style={styles.note}>
            Tip: If the button doesn’t respond in an embedded frame, open this page in a new tab.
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
  title: {
    fontSize: 18,
    fontWeight: 700,
    color: "white",
    letterSpacing: 0.2,
  },
  sub: {
    marginTop: 6,
    fontSize: 13,
    lineHeight: 1.5,
    color: "rgba(255,255,255,0.72)",
  },
  note: {
    marginTop: 12,
    fontSize: 12,
    color: "rgba(255,255,255,0.55)",
  },
};
