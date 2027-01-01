/**
 * Brand assets: one place for file paths and intrinsic sizes. Files live in /public/brand and are
 * named nivocraft-<asset>-<variant>. In the UI use components/brand/Wordmark (inline SVG).
 * Favicons use the Next.js file convention instead (src/app/favicon.ico, icon.png, apple-icon.png).
 */
export interface BrandAsset {
  src: string;
  width: number;
  height: number;
}

export const BRAND = {
  /** Mark and wordmark with white text, for dark surfaces (OG cards). */
  logoHorizontalDark: { src: '/brand/nivocraft-wordmark-dark.png', width: 852, height: 200 },
  /** Same lockup with ink text, for light surfaces. */
  logoHorizontalLight: { src: '/brand/nivocraft-wordmark-light.png', width: 852, height: 200 },
  /** The mark alone on a square: avatars, small badges, structured data. */
  iconRound: { src: '/brand/nivocraft-mark.png', width: 512, height: 512 },
} as const satisfies Record<string, BrandAsset>;
