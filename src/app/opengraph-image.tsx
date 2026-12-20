import { readFile } from 'node:fs/promises';
import path from 'node:path';

import { ImageResponse } from 'next/og';

import { BRAND } from '@/config/brand';
import { SITE } from '@/config/site';

export const alt = 'NivoCraft AI receptionist booking a med spa consultation after hours';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/**
 * Colors repeat the brand tokens as literals: ImageResponse cannot read CSS variables.
 * Social preview for every page: brand lockup and the page's core promise on the brand navy.
 * Text and the logo only; no statistics, client names or invented results. Static text, so
 * it is generated once at build time.
 */
export default async function OpenGraphImage() {
  const logo = await readFile(path.join(process.cwd(), 'public', BRAND.logoHorizontalDark.src));
  const logoSrc = `data:image/png;base64,${logo.toString('base64')}`;
  const logoHeight = 72;
  const logoWidth = Math.round(
    (BRAND.logoHorizontalDark.width / BRAND.logoHorizontalDark.height) * logoHeight,
  );

  return new ImageResponse(
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        width: '100%',
        height: '100%',
        padding: '72px 80px',
        background: 'linear-gradient(135deg, #0b1f2a 0%, #0b1f2a 55%, #0d3a40 100%)',
        color: '#ffffff',
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse renders plain elements */}
      <img src={logoSrc} width={logoWidth} height={logoHeight} alt="" />
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div
          style={{ fontSize: 28, letterSpacing: 4, color: '#5eead4', textTransform: 'uppercase' }}
        >
          AI receptionist for med spas
        </div>
        <div style={{ marginTop: 24, fontSize: 76, fontWeight: 800, lineHeight: 1.08 }}>
          Turn after-hours inquiries into booked consultations.
        </div>
      </div>
      <div style={{ fontSize: 28, color: '#b7c7cf' }}>{new URL(SITE.url).host}</div>
    </div>,
    size,
  );
}
