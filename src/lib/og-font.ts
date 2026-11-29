// OG image fonts — bundled in the repo as base64 (see noto-sans-sc-700.ts)
// so the routes need no runtime font download: the sandbox build has no
// network-fetch approval for jsDelivr, and Vercel builds stay self-contained.
// Single 700 weight is used for all OG text (headings + body).
import { NOTO_SANS_SC_700_BASE64 } from './noto-sans-sc-700';

export interface OgFont {
  name: string;
  data: ArrayBuffer;
  style: 'normal';
  weight: 400 | 700;
}

let cached: OgFont[] | null = null;

export async function loadOgFonts(): Promise<OgFont[]> {
  if (cached) return cached;
  const data = Buffer.from(NOTO_SANS_SC_700_BASE64, 'base64');
  const buf = data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength);
  cached = [
    { name: 'Noto Sans SC', data: buf, style: 'normal', weight: 400 },
    { name: 'Noto Sans SC', data: buf, style: 'normal', weight: 700 },
  ];
  return cached;
}
