import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { siteName } from '@/lib/seo';

// ImageResponse needs embedded artwork during the static build.
const logo = readFileSync(join(process.cwd(), 'public/orcacast-dark.svg'), 'base64');

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = 'image/png';

interface OgImageInput {
  /** Headline, kept short enough to breathe at 1200x630. */
  title: string;
  /** One supporting line under the rule. */
  subtitle: string;
}

/**
 * Shared Open Graph card. Satori supports a flexbox subset of CSS, so every
 * container here is explicitly display:flex and layout uses no grid.
 */
export function renderOgImage({ title, subtitle }: OgImageInput) {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        backgroundColor: '#0b2031',
        padding: '72px 80px',
        fontFamily: 'sans-serif',
      }}
    >
      <img src={`data:image/svg+xml;base64,${logo}`} alt={siteName} width={212} height={45} />

      {/* Headline */}
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div
          style={{
            display: 'flex',
            fontSize: 68,
            fontWeight: 800,
            lineHeight: 1.08,
            letterSpacing: -1.5,
            color: '#fcfdfb',
            maxWidth: 940,
          }}
        >
          {title}
        </div>
      </div>

      {/* Rule + supporting line */}
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div
          style={{
            display: 'flex',
            width: 96,
            height: 4,
            backgroundColor: '#66f4d6',
            marginBottom: 26,
          }}
        />
        <div
          style={{
            display: 'flex',
            fontSize: 27,
            color: '#c4d4de',
            maxWidth: 900,
          }}
        >
          {subtitle}
        </div>
      </div>
    </div>,
    { ...ogSize },
  );
}
