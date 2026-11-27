import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { findCard, sections } from '../../../lib/navi'
import CardDetail from './CardDetail'

export function generateStaticParams() {
  return sections.flatMap((section) =>
    section.cards.map((card) => ({ card_id: card.id })),
  )
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ card_id: string }>
}): Promise<Metadata> {
  const { card_id } = await params
  const found = findCard(card_id)
  if (!found) return { title: '工具未找到 | AI导航站' }
  const { card, section } = found
  const title = `${card.name} | AI导航站`
  const description = `${card.name}：${card.description}（分类：${section.title}）`
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `https://next-navi.vercel.app/card/${card.id}`,
      siteName: 'AI导航站 Next-Navi',
      locale: 'zh_CN',
      type: 'website',
    },
    alternates: { canonical: `/card/${card.id}` },
  }
}

export default async function CardPage({
  params,
}: {
  params: Promise<{ card_id: string }>
}) {
  const { card_id } = await params
  const found = findCard(card_id)
  if (!found) notFound()
  return <CardDetail card={found.card} section={found.section} />
}
