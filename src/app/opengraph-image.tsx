import { readFile } from 'fs/promises';
import { join } from 'path';
import { ImageResponse } from 'next/og';

export const alt = 'Marco Whyte, staff software engineer at Zite';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// Satori can't read woff2, and Google serves TTF to clients that don't ask
// for anything newer.
const loadArchivo = async (weight: number) => {
  try {
    const css = await (
      await fetch(
        `https://fonts.googleapis.com/css2?family=Archivo:wght@${weight}`
      )
    ).text();
    const url = css.match(
      /src: url\((.+?)\) format\('(?:truetype|opentype)'\)/
    )?.[1];
    return url ? await (await fetch(url)).arrayBuffer() : undefined;
  } catch {
    return undefined;
  }
};

export default async function OpengraphImage() {
  const [photo, heavy, regular] = await Promise.all([
    readFile(join(process.cwd(), 'public/me.png')),
    loadArchivo(800),
    loadArchivo(400),
  ]);
  const fonts = [
    heavy && { name: 'Archivo', data: heavy, weight: 800 as const },
    regular && { name: 'Archivo', data: regular, weight: 400 as const },
  ].filter((font) => !!font);

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          background: '#eef1ee',
          color: '#10191b',
          fontFamily: 'Archivo',
          position: 'relative',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            padding: '0 0 0 80px',
            width: 700,
          }}
        >
          <div
            style={{
              fontSize: 132,
              fontWeight: 800,
              lineHeight: 0.9,
              letterSpacing: '-0.02em',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <span>Marco</span>
            <span>Whyte</span>
          </div>
          <div
            style={{
              marginTop: 40,
              fontSize: 34,
              lineHeight: 1.3,
              color: '#55625f',
              display: 'flex',
              flexWrap: 'wrap',
            }}
          >
            <span>Staff software engineer at</span>
            <span style={{ color: '#d63d1e', marginLeft: 10 }}>Zite</span>
          </div>
          <div style={{ marginTop: 56, fontSize: 28, color: '#10191b' }}>
            marcowhyte.com
          </div>
        </div>
        <img
          src={`data:image/png;base64,${photo.toString('base64')}`}
          width={554 * 1.25}
          height={451 * 1.25}
          style={{ position: 'absolute', right: -60, bottom: 0 }}
        />
        <div
          style={{
            position: 'absolute',
            left: 80,
            top: 0,
            width: 120,
            height: 14,
            background: '#d63d1e',
          }}
        />
      </div>
    ),
    { ...size, fonts: fonts.length ? fonts : undefined }
  );
}
