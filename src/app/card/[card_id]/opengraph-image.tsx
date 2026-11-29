import { ImageResponse } from 'next/og'
import { findCard, sections } from '../../../lib/navi'
import { loadOgFonts } from '../../../lib/og-font'

export const alt = 'AI 工具'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export function generateStaticParams() {
  return sections.flatMap((section) =>
    section.cards.map((card) => ({ card_id: card.id })),
  )
}

export default async function Image({
  params,
}: {
  params: Promise<{ card_id: string }>
}) {
  const { card_id } = await params
  const found = findCard(card_id)
  const fonts = await loadOgFonts()

  const name = found?.card.name ?? 'AI导航站'
  const desc = (found?.card.description ?? '').slice(0, 64)
  const category = found?.section.title ?? ''
  const first = name.charAt(0)

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          gap: 56,
          padding: '72px 88px',
          background:
            'linear-gradient(135deg, #EEF2FF 0%, #FFFFFF 55%, #FDF2FF 100%)',
          fontFamily: 'Noto Sans SC',
        }}
      >
        <div
          style={{
            width: 208,
            height: 208,
            flexShrink: 0,
            borderRadius: 44,
            background:
              'linear-gradient(135deg, #6366F1, #8B5CF6 50%, #D946EF)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 120,
            fontWeight: 700,
            color: '#FFFFFF',
          }}
        >
          {first}
        </div>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            minWidth: 0,
          }}
        >
          {category && (
            <div
              style={{
                fontSize: 28,
                fontWeight: 700,
                color: '#4F46E5',
                background: '#EEF2FF',
                borderRadius: 999,
                padding: '8px 20px',
              }}
            >
              {category}
            </div>
          )}
          <div
            style={{
              fontSize: 84,
              fontWeight: 700,
              color: '#111827',
              marginTop: 20,
              lineHeight: 1.1,
            }}
          >
            {name}
          </div>
          {desc && (
            <div
              style={{
                fontSize: 32,
                color: '#64748B',
                marginTop: 18,
                lineHeight: 1.4,
              }}
            >
              {desc}
            </div>
          )}
          <div
            style={{
              fontSize: 28,
              color: '#8B5CF6',
              marginTop: 32,
              fontWeight: 700,
            }}
          >
            AI导航站 · next-navi.vercel.app
          </div>
        </div>
      </div>
    ),
    { ...size, fonts },
  )
}
