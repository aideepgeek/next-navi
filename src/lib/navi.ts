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

/** Short English slugs for the category landing pages (/category/[slug]). */
export const sectionSlugs: Record<string, string> = {
  'DeepGeek 精选': 'deepgeek-picks',
  'AI热门工具': 'trending',
  'AI对话聊天': 'ai-chat',
  'AI搜索': 'ai-search',
  'AI写作与办公': 'writing-office',
  '编程与开发': 'coding-dev',
  'AI绘画': 'image',
  'AI视频': 'video',
  'AI音乐': 'music',
  'AI新闻': 'news',
  '大模型API': 'llm-apis',
  'Agent工具': 'agents',
  'AI机器人': 'ai-bots',
  'AI办公': 'office',
  'AI设计': 'design',
  'AI翻译': 'translation',
  'AI语音': 'voice',
}

export function sectionSlug(section: Section): string {
  return sectionSlugs[section.title] ?? section.title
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
