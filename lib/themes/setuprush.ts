// ─── Setup Rush palettes (single source: @setuprush/chart) ───────────────────
// The 38 game palettes live in setuprush-chart and are vendored here as
// setuprush-themes.json (`npm run sync:themes` refreshes the copy; see
// scripts/sync-themes.mjs). This module turns any palette into the app's
// ThemeTokens: semantic colors come from the palette verbatim, the panel
// ladder is derived by mixing bg -> text at fixed ratios (tuned so the
// default `terminal` palette reproduces the hand-made Setup Rush theme),
// and washes are the semantic colors at fixed alphas. Study colors with no
// palette equivalent (POC, VWAP, warn) stay app-level constants.

import type { ThemeTokens } from "../theme";
import themesFile from "./setuprush-themes.json";

export interface SetuprushPalette {
  name: string;
  label: string;
  description: string;
  light: boolean;
  bg: string;
  text: string;
  muted: string;
  grid: string;
  up: string;
  down: string;
  wickUp: string;
  wickDown: string;
  outline: string;
  bull: string;
  bear: string;
  gain: string;
  loss: string;
  ext: string | null;
  tokens: Record<string, string>;
  looks: unknown;
}

interface SetuprushThemesFile {
  schema: number;
  version: string;
  default: string;
  names: string[];
  styles: string[];
  themes: Record<string, SetuprushPalette>;
}

const file = themesFile as unknown as SetuprushThemesFile;

export const SETUPRUSH_THEME_NAMES: string[] = file.names;
export const SETUPRUSH_DEFAULT_PALETTE: string = file.default;
export const SETUPRUSH_STYLES: string[] = file.styles;

export function setuprushPalette(name: string): SetuprushPalette {
  const palette = file.themes[name];
  if (!palette) throw new Error(`unknown Setup Rush palette: ${name}`);
  return palette;
}

// App-level study colors: the chart palettes carry no POC/VWAP/warn.
const POC = "#8ab4f8";
const VWAP = "#b4a2ff";
const WARN = "#e9b949";

type Rgb = [number, number, number];

function parseHex(hex: string): Rgb {
  const m = /^#([0-9a-f]{6})$/i.exec(hex);
  if (!m) throw new Error(`expected #rrggbb color, got: ${hex}`);
  const n = parseInt(m[1], 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function toHex([r, g, b]: Rgb): string {
  const c = (v: number) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0");
  return `#${c(r)}${c(g)}${c(b)}`;
}

/** Mix `from` toward `to` by `t` (0 = from, 1 = to), per channel. */
export function mixHex(from: string, to: string, t: number): string {
  const a = parseHex(from);
  const b = parseHex(to);
  return toHex([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]);
}

function withAlpha(hex: string, alpha: number): string {
  const [r, g, b] = parseHex(hex);
  return `rgba(${r},${g},${b},${alpha})`;
}

/** Full app tokens for one Setup Rush palette. Pure; same input, same output. */
export function setuprushTokens(palette: SetuprushPalette): ThemeTokens {
  const { bg, text, muted, bull, bear } = palette;
  const ladder = (t: number) => mixHex(bg, text, t);
  const dimmed = mixHex(muted, bg, 0.22);
  return {
    "--bg-base": bg,
    "--bg-surface": ladder(0.013),
    "--bg-panel": ladder(0.038),
    "--bg-panel-alt": ladder(0.06),
    "--bg-hover": ladder(0.077),
    "--bg-active": ladder(0.12),
    "--border": ladder(0.107),
    "--border-muted": ladder(0.068),
    "--text-primary": text,
    "--text-secondary": muted,
    "--text-muted": dimmed,
    "--text-accent": text,
    "--buy": bull,
    "--buy-dim": mixHex(bull, bg, 0.38),
    "--buy-bg": withAlpha(bull, 0.08),
    "--buy-border": withAlpha(bull, 0.28),
    "--sell": bear,
    "--sell-dim": mixHex(bear, bg, 0.38),
    "--sell-bg": withAlpha(bear, 0.1),
    "--sell-border": withAlpha(bear, 0.32),
    "--neutral": dimmed,
    "--highlight": text,
    "--highlight-dim": withAlpha(text, 0.1),
    "--poc": POC,
    "--vwap": VWAP,
    "--warn": WARN,
    "--grid": withAlpha(text, 0.04),
    "--shadow": "rgba(0,0,0,0.6)",
    "--accent": text,
    "--on-accent": bg,
  };
}
