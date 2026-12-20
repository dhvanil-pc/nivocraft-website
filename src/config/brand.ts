/**
 * Brand assets: one place for file paths and intrinsic sizes. Files live in /public/brand and are
 * named nivocraft-<asset>-<variant>. Never reference a logo path from a component directly.
 * Favicons use the Next.js file convention instead (src/app/favicon.ico, icon.png, apple-icon.png).
 */
export interface BrandAsset {
  src: string;
  width: number;
  height: number;
}

export const BRAND = {
  /** Mark and wordmark side by side, for dark surfaces (header, footer). */
  logoHorizontalDark: {
    src: '/brand/nivocraft-logo-horizontal-dark.png',
    width: 1142,
    height: 210,
  },
  /** Same lockup with dark text, for light surfaces. */
  logoHorizontalLight: {
    src: '/brand/nivocraft-logo-horizontal-light.png',
    width: 1141,
    height: 209,
  },
  /** The N mark in a navy circle: avatars, small badges, structured data. */
  iconRound: { src: '/brand/nivocraft-icon-round.png', width: 512, height: 512 },
  /** Navy circle with the mark and the wordmark: social profiles. */
  logoRoundWordmark: { src: '/brand/nivocraft-logo-round-wordmark.png', width: 512, height: 512 },
} as const satisfies Record<string, BrandAsset>;
