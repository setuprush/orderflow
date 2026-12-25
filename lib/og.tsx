// Changed by Setup Rush, December 2026 (see NOTICE).
// Shared social share card (Open Graph, X, LinkedIn, Discord, Slack,
// WhatsApp, iMessage, Telegram…). Rendered to a static PNG at build time.
// Typographic on purpose: no chart is drawn, because a generated chart would
// show prices that never traded.

import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { SITE } from "@/lib/site";

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_ALT = `${SITE.name}: live footprint, CVD, order book, liquidations, open interest and 3D surfaces`;

const asset = (...parts: string[]) => readFile(join(process.cwd(), "assets", ...parts));

// Setup Rush palette (setup-rush-app/src/index.css).
const C = {
  bg: "#0a0a0b",
  text: "#f4f3ef",
  muted: "#97979c",
  line: "#232326",
};

const FEATURES = ["Footprint", "CVD", "Liquidations", "Open interest", "3D surfaces"];

// Fonts and the mark don't depend on the request: load once at module scope so
// the image is prerendered at build time.
const ASSETS = Promise.all([
  asset("fonts", "BigShouldersDisplay-ExtraBold.ttf"),
  asset("fonts", "Archivo-Medium.ttf"),
  asset("fonts", "GeistMono-SemiBold.ttf"),
  asset("brand", "mark-r.png"),
]);

export async function renderShareImage() {
  const [display, sans, mono, mark] = await ASSETS;
  const markUri = `data:image/png;base64,${mark.toString("base64")}`;
  const W = OG_SIZE.width;
  const H = OG_SIZE.height;
  const inset = 28;
  const cut = 28;
  // A chamfered hairline frame: top-right and bottom-left corners cut.
  const frame = [
    [inset, inset],
    [W - inset - cut, inset],
    [W - inset, inset + cut],
    [W - inset, H - inset],
    [inset + cut, H - inset],
    [inset, H - inset - cut],
  ]
    .map(([x, y]) => `${x},${y}`)
    .join(" ");

  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: C.bg,
          color: C.text,
          fontFamily: "Archivo",
          padding: "84px 96px 88px",
        }}
      >
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", left: 0, top: 0 }}>
          <polygon points={frame} fill="none" stroke={C.line} strokeWidth={2} />
        </svg>

        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- satori renders plain <img> */}
          <img src={markUri} width={54} height={72} alt="" />
          <span style={{ fontFamily: "Geist Mono", fontSize: 24, letterSpacing: 4, color: C.muted, textTransform: "uppercase" }}>
            Setup Rush
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <span
            style={{
              fontFamily: "Big Shoulders Display",
              fontSize: 176,
              lineHeight: 0.84,
              letterSpacing: 2,
              textTransform: "uppercase",
              whiteSpace: "nowrap",
            }}
          >
            Order Flow
          </span>
          <div style={{ display: "flex", gap: 14, whiteSpace: "nowrap" }}>
            {FEATURES.map((label, i) => (
              <span
                key={label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  fontFamily: "Geist Mono",
                  fontSize: 20,
                  letterSpacing: 1.5,
                  color: C.muted,
                  textTransform: "uppercase",
                }}
              >
                {i > 0 && <span style={{ width: 6, height: 6, background: "#3a3a40" }} />}
                {label}
              </span>
            ))}
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: C.muted }}>
          <span>10 crypto venues, live</span>
          <span>github.com/setuprush/orderflow</span>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: "Big Shoulders Display", data: display, weight: 800, style: "normal" },
        { name: "Archivo", data: sans, weight: 500, style: "normal" },
        { name: "Geist Mono", data: mono, weight: 600, style: "normal" },
      ],
    }
  );
}
