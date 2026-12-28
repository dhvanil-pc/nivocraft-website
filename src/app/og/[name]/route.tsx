import { readFile } from 'node:fs/promises';
import path from 'node:path';

import { ImageResponse } from 'next/og';

import { BRAND } from '@/config/brand';
import { OG_CARDS, type OgCard } from '@/config/og';

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(OG_CARDS).map((card) => ({ name: `${card}.png` }));
}

/**
 * Social preview card. Colors repeat the brand tokens as literals because ImageResponse cannot
 * read CSS variables.
 */
export async function GET(_request: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  const card = OG_CARDS[name.replace(/\.png$/, '') as OgCard];
  if (!card) return new Response('Not found', { status: 404 });

  const logo = await readFile(path.join(process.cwd(), 'public', BRAND.logoHorizontalDark.src));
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
      <img
        src={`data:image/png;base64,${logo.toString('base64')}`}
        width={logoWidth}
        height={logoHeight}
        alt=""
      />
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ fontSize: 32, color: '#5eead4' }}>{card.label}</div>
        <div style={{ marginTop: 24, fontSize: 72, fontWeight: 800, lineHeight: 1.1 }}>
          {card.title}
        </div>
      </div>
      <div style={{ fontSize: 28, color: '#b7c7cf' }}>nivocraft.com</div>
    </div>,
    { width: 1200, height: 630 },
  );
}
