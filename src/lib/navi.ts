import rawData from '../../data.json'
import type { Lang } from '../app/providers'

export interface Card {
  id: string
  name: string
  description: string
  description_en: string
  img?: string
  icon?: string
  link: string
}

export interface Section {
  title: string
  title_en: string
  cards: Card[]
}

export const sections: Section[] = rawData as Section[]

export function sectionTitle(section: Section, lang: Lang): string {
  return lang === 'en' ? section.title_en : section.title
}

export function cardDescription(card: Card, lang: Lang): string {
  return lang === 'en' ? card.description_en : card.description
}

export function findCard(cardId: string): { card: Card; section: Section } | null {
  for (const section of sections) {
    const card = section.cards.find((c) => c.id === cardId)
    if (card) return { card, section }
  }
  return null
}

/** DeepGeek sister projects, linked from the nav, footer and picks section. */
export const sisterProjects = [
  {
    name: 'AI Daily',
    nameZh: 'AI 日报',
    url: 'https://aideepgeek.github.io/ai-daily/',
    description: '每天精选全球 AI 动态、工具评测与趋势分析',
    description_en: 'Daily curated global AI news, reviews and trends',
  },
  {
    name: 'ThemeHub',
    nameZh: 'ThemeHub',
    url: 'https://theme-hub-six.vercel.app/',
    description: '75 个带已核实预览的免费建站主题',
    description_en: '75 free site themes with verified live previews',
  },
  {
    name: 'next-navi',
    nameZh: 'next-navi',
    url: 'https://github.com/aideepgeek/next-navi',
    description: '本站源码：Next.js AI 导航站',
    description_en: 'This site’s source: a Next.js AI navigation site',
  },
] as const
