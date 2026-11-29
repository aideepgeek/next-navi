import { ImageResponse } from 'next/og'
import { sections } from '../lib/navi'
import { loadOgFonts } from '../lib/og-font'

export const alt = 'AI导航站 — 发现优质 AI 工具'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function Image() {
  const fonts = await loadOgFonts()
  const total = sections.reduce((n, s) => n + s.cards.length, 0)
  const subtitle = `精选 ${total} 个 AI 工具 · ${sections.length} 个分类 · 中英双语`

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '72px 88px',
          background:
            'linear-gradient(135deg, #EEF2FF 0%, #FFFFFF 55%, #FDF2FF 100%)',
          fontFamily: 'Noto Sans SC',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
          <div
            style={{
              width: 84,
              height: 84,
              borderRadius: 20,
              background:
                'linear-gradient(135deg, #6366F1, #8B5CF6 50%, #D946EF)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg width="52" height="52" viewBox="0 0 64 64">
              <path
                fill="#FFFFFF"
                d="M32 13 C34.5 23.5 40.5 29.5 51 32 C40.5 34.5 34.5 40.5 32 51 C29.5 40.5 23.5 34.5 13 32 C23.5 29.5 29.5 23.5 32 13 Z"
              />
            </svg>
          </div>
          <div style={{ fontSize: 44, fontWeight: 700, color: '#1E1B4B' }}>
            AI导航站
          </div>
        </div>
        <div
          style={{
            fontSize: 92,
            fontWeight: 700,
            color: '#4F46E5',
            marginTop: 36,
            lineHeight: 1.1,
          }}
        >
          发现优质 AI 工具
        </div>
        <div style={{ fontSize: 36, color: '#64748B', marginTop: 28 }}>
          {subtitle}
        </div>
        <div
          style={{
            fontSize: 30,
            color: '#8B5CF6',
            marginTop: 56,
            fontWeight: 700,
          }}
        >
          next-navi.vercel.app
        </div>
      </div>
    ),
    { ...size, fonts },
  )
}
