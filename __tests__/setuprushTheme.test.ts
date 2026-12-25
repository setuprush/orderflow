import { THEMES } from "../lib/theme";
import {
  SETUPRUSH_DEFAULT_PALETTE,
  SETUPRUSH_STYLES,
  SETUPRUSH_THEME_NAMES,
  mixHex,
  setuprushPalette,
  setuprushTokens,
} from "../lib/themes/setuprush";

const HEX = /^#[0-9a-f]{6}$/i;
const COLOR = /^(#[0-9a-f]{6}|rgba\(\d+,\d+,\d+,[\d.]+\))$/i;

describe("vendored Setup Rush palettes (@setuprush/chart themes.json)", () => {
  it("carries all 38 palettes with terminal as the default", () => {
    expect(SETUPRUSH_THEME_NAMES).toHaveLength(38);
    expect(SETUPRUSH_THEME_NAMES).toContain("royal");
    expect(SETUPRUSH_DEFAULT_PALETTE).toBe("terminal");
    expect(SETUPRUSH_STYLES).toContain("classic");
    for (const name of SETUPRUSH_THEME_NAMES) {
      const palette = setuprushPalette(name);
      expect(palette.name).toBe(name);
      for (const key of ["bg", "text", "muted", "bull", "bear"] as const) {
        expect(palette[key]).toMatch(HEX);
      }
    }
  });

  it("rejects unknown palette names", () => {
    expect(() => setuprushPalette("nope")).toThrow(/unknown Setup Rush palette/);
  });
});

describe("setuprushTokens", () => {
  it("sources semantic colors verbatim for every palette", () => {
    for (const name of SETUPRUSH_THEME_NAMES) {
      const palette = setuprushPalette(name);
      const tokens = setuprushTokens(palette);
      expect(tokens["--bg-base"]).toBe(palette.bg);
      expect(tokens["--text-primary"]).toBe(palette.text);
      expect(tokens["--text-secondary"]).toBe(palette.muted);
      expect(tokens["--buy"]).toBe(palette.bull);
      expect(tokens["--sell"]).toBe(palette.bear);
      expect(tokens["--on-accent"]).toBe(palette.bg);
      for (const value of Object.values(tokens)) expect(value).toMatch(COLOR);
    }
  });

  it("derives a monotone panel ladder from bg toward text", () => {
    const tokens = setuprushTokens(setuprushPalette("terminal"));
    const sum = (hex: string) =>
      [1, 3, 5].reduce((n, i) => n + parseInt(hex.slice(i, i + 2), 16), 0);
    const ladder = ["--bg-base", "--bg-surface", "--bg-panel", "--bg-panel-alt", "--bg-hover", "--bg-active"] as const;
    for (let i = 1; i < ladder.length; i++) {
      expect(sum(tokens[ladder[i]])).toBeGreaterThan(sum(tokens[ladder[i - 1]]));
    }
  });

  it("is the app's default theme, unchanged in its semantic colors", () => {
    const tokens = THEMES["setup-rush"];
    expect(tokens["--bg-base"]).toBe("#0a0a0b");
    expect(tokens["--text-primary"]).toBe("#f4f3ef");
    expect(tokens["--buy"]).toBe("#f4f3ef");
    expect(tokens["--sell"]).toBe("#ff4b3e");
    // Pins the terminal output so a palette or ratio change is deliberate.
    expect(tokens).toEqual(setuprushTokens(setuprushPalette("terminal")));
  });
});

describe("mixHex", () => {
  it("hits the endpoints and the midpoint", () => {
    expect(mixHex("#000000", "#ffffff", 0)).toBe("#000000");
    expect(mixHex("#000000", "#ffffff", 1)).toBe("#ffffff");
    expect(mixHex("#000000", "#ffffff", 0.5)).toBe("#808080");
  });

  it("rejects non-hex colors", () => {
    expect(() => mixHex("red", "#ffffff", 0.5)).toThrow(/#rrggbb/);
  });
});
