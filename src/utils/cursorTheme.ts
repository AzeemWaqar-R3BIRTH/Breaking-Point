export type CursorTheme = 'dark' | 'light';

export interface RgbColor {
  r: number;
  g: number;
  b: number;
  a: number;
}

/**
 * Parses rgb(...), rgba(...), or #RRGGBB strings into numeric channels.
 */
export function parseCssColor(colorStr: string): RgbColor | null {
  if (!colorStr) return null;
  const trimmed = colorStr.trim().toLowerCase();
  if (trimmed === 'transparent') {
    return { r: 0, g: 0, b: 0, a: 0 };
  }
  if (trimmed.startsWith('#')) {
    const hex = trimmed.slice(1);
    if (hex.length === 6) {
      return {
        r: parseInt(hex.slice(0, 2), 16),
        g: parseInt(hex.slice(2, 4), 16),
        b: parseInt(hex.slice(4, 6), 16),
        a: 1,
      };
    }
    if (hex.length === 3) {
      return {
        r: parseInt(hex[0] + hex[0], 16),
        g: parseInt(hex[1] + hex[1], 16),
        b: parseInt(hex[2] + hex[2], 16),
        a: 1,
      };
    }
  }
  const match = trimmed.match(/rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*[,/]\s*([\d.]+))?\s*\)/);
  if (!match) return null;
  return {
    r: Number(match[1]),
    g: Number(match[2]),
    b: Number(match[3]),
    a: match[4] !== undefined ? Number(match[4]) : 1,
  };
}

/**
 * Computes WCAG relative luminance [0, 1] for sRGB channels [0..255].
 */
export function computeRelativeLuminance(r: number, g: number, b: number): number {
  const toLinear = (c: number): number => {
    const v = c / 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

export interface CursorStackSample {
  explicitTheme?: string | null;
  backgroundColor?: string | null;
}

/**
 * Resolves the adaptive cursor contrast theme from a top-to-bottom stack of elements under the pointer.
 * Returns 'light' (gold #FFCA28 cursor) when hovering dark surfaces,
 * or 'dark' (obsidian #121212 cursor) when hovering light editorial surfaces.
 */
export function resolveCursorThemeFromStack(stack: CursorStackSample[]): CursorTheme {
  for (const item of stack) {
    if (item.explicitTheme === 'dark') {
      return 'light';
    }
    if (item.explicitTheme === 'light') {
      return 'dark';
    }
    if (item.backgroundColor) {
      const parsed = parseCssColor(item.backgroundColor);
      if (parsed && parsed.a > 0.25) {
        const lum = computeRelativeLuminance(parsed.r, parsed.g, parsed.b);
        return lum < 0.38 ? 'light' : 'dark';
      }
    }
  }
  return 'dark';
}
