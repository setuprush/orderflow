// Changed by Setup Rush, December 2026 (see NOTICE).
// Site-wide identity used by metadata, the web manifest and share images.

function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  // Vercel exposes the production domain at build time.
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

export const SITE = {
  name: "Setup Rush Order Flow",
  title: "Order Flow · Setup Rush",
  shortName: "Order Flow",
  description:
    "Open-source order flow terminal by Setup Rush: live footprint, CVD, order book, liquidations, open interest and 3D surfaces across 10 crypto venues.",
  url: resolveSiteUrl(),
  repo: "https://github.com/setuprush/orderflow",
  home: "https://setuprush.com",
  themeColor: "#0a0a0b",
  accent: "#ff5a1f",
  keywords: [
    "Setup Rush",
    "order flow",
    "footprint chart",
    "volume profile",
    "cumulative delta",
    "CVD",
    "VWAP",
    "order book",
    "depth of market",
    "liquidations",
    "open interest",
    "funding rate",
    "volume z-score",
    "realized volatility",
    "crypto trading terminal",
    "bitcoin order flow",
    "market microstructure",
    "Binance",
    "Bybit",
    "OKX",
    "Hyperliquid",
  ],
};
