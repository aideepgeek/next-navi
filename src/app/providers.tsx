'use client'

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

export type Lang = 'zh' | 'en'
export type Theme = 'light' | 'dark'

export type Dict = {
  searchTitle: string
  searchPlaceholder: string
  searchButton: string
  clearSearch: string
  home: string
  about: string
  aiDaily: string
  themeHub: string
  githubRepo: string
  deepgeekPicks: string
  categories: string
  resultsFor: string
  resultsUnit: string
  noResults: string
  noResultsHint: string
  visitSite: string
  backHome: string
  relatedTools: string
  footerTagline: string
  allRights: string
  language: string
  themeLight: string
  themeDark: string
  statTools: string
  statCategories: string
  statBilingual: string
  backToTop: string
  copyLink: string
  copied: string
  favorites: string
  favoritesEmpty: string
  allTools: string
  submitTool: string
  favorite: string
  unfavorite: string
  submitTitle: string
  submitDesc: string
  fieldName: string
  fieldLink: string
  fieldCategory: string
  fieldDescZh: string
  fieldDescEn: string
  submitButton: string
  submitNote: string
  shareX: string
  shareNative: string
  rankings: string
  rankingsSubtitle: string
  rankingsMonthlyVisits: string
  rankingsOfficialUsers: string
  rankingsTrancoRank: string
  rankingsNoVisits: string
  rankingsNoData: string
  rankingsTop3: string
  rankingsMethodTitle: string
  rankingsMethodVisits: string
  rankingsMethodTranco: string
  rankingsMethodOfficial: string
  rankingsMethodNote: string
}

const dict: Record<Lang, Dict> = {
  zh: {
    searchTitle: '搜索本站内容',
    searchPlaceholder: '输入工具名称或关键词，如 ChatGPT、视频、搜索…',
    searchButton: '搜索',
    clearSearch: '清空',
    home: '首页',
    about: '关于',
    aiDaily: 'AI 日报',
    themeHub: 'ThemeHub',
    githubRepo: 'GitHub 仓库',
    deepgeekPicks: 'DeepGeek 精选',
    categories: '分类',
    resultsFor: '找到',
    resultsUnit: '个结果',
    noResults: '没有找到相关工具',
    noResultsHint: '换个关键词试试，或清空搜索查看全部工具',
    visitSite: '链接直达',
    backHome: '返回首页',
    relatedTools: '同类推荐',
    footerTagline: '发现优质 AI 工具的最佳平台',
    allRights: '版权所有',
    language: 'EN',
    themeLight: '浅色',
    themeDark: '深色',
    statTools: '个工具',
    statCategories: '个分类',
    statBilingual: '中英双语',
    backToTop: '回到顶部',
    copyLink: '复制链接',
    copied: '已复制',
    favorites: '我的收藏',
    favoritesEmpty: '还没有收藏，点击卡片右上角的 ★ 收藏工具',
    allTools: '全部工具',
    submitTool: '提交工具',
    favorite: '收藏',
    unfavorite: '取消收藏',
    submitTitle: '提交新工具',
    submitDesc: '发现好用的 AI 工具？填表提交，会在 GitHub 上为你打开一个预填好的 issue，登录后点提交即可。',
    fieldName: '工具名称',
    fieldLink: '官网链接',
    fieldCategory: '分类',
    fieldDescZh: '一句话中文介绍',
    fieldDescEn: '一句话英文介绍（可选）',
    submitButton: '去 GitHub 提交',
    submitNote: '提交后由站长核实链接可用再收录，失效链接不收录。',
    rankings: '排行榜',
    rankingsSubtitle: '按月访问量与域名流量排序的 AI 工具热度榜',
    rankingsMonthlyVisits: '月访问量',
    rankingsOfficialUsers: '官方用户量',
    rankingsTrancoRank: 'Tranco 全球排名',
    rankingsNoVisits: '暂无访问量数据',
    rankingsNoData: '暂无公开数据',
    rankingsTop3: '访问量前三',
    rankingsMethodTitle: '数据来源与说明',
    rankingsMethodVisits: '月访问量：Toolify.ai 月榜（结合 SimilarWeb 校验），2026 年 11 月数据。',
    rankingsMethodTranco: '没有访问量数据的工具按 Tranco 全球域名流量排名排序；同一域名下的产品共享排名（如 Google、Microsoft 系）。',
    rankingsMethodOfficial: '官方用户量为厂商财报、发布会或第三方统计的公开口径，各行口径（周活 / 月活 / 注册用户）不同，不可直接比较。',
    rankingsMethodNote: '访问量是网站流量的第三方估算，不等于 App 使用量，仅供参考；数据每月更新。',
    shareX: '分享到 X',
    shareNative: '分享',
  },
  en: {
    searchTitle: 'Search this site',
    searchPlaceholder: 'Type a tool name or keyword, e.g. ChatGPT, video, search…',
    searchButton: 'Search',
    clearSearch: 'Clear',
    home: 'Home',
    about: 'About',
    aiDaily: 'AI Daily',
    themeHub: 'ThemeHub',
    githubRepo: 'GitHub Repo',
    deepgeekPicks: 'DeepGeek Picks',
    categories: 'Categories',
    resultsFor: 'Found',
    resultsUnit: 'results',
    noResults: 'No matching tools found',
    noResultsHint: 'Try another keyword, or clear the search to see all tools',
    visitSite: 'Visit site',
    backHome: 'Back to home',
    relatedTools: 'Related tools',
    footerTagline: 'The best place to discover great AI tools',
    allRights: 'All rights reserved',
    language: '中文',
    themeLight: 'Light',
    themeDark: 'Dark',
    statTools: 'tools',
    statCategories: 'categories',
    statBilingual: 'Bilingual',
    backToTop: 'Back to top',
    copyLink: 'Copy link',
    copied: 'Copied',
    favorites: 'My favorites',
    favoritesEmpty: 'No favorites yet — tap ★ on a card to save it',
    allTools: 'All tools',
    submitTool: 'Submit a tool',
    favorite: 'Favorite',
    unfavorite: 'Unfavorite',
    submitTitle: 'Submit a new tool',
    submitDesc: 'Found a great AI tool? Fill in the form and a pre-filled GitHub issue will open — sign in and submit it.',
    fieldName: 'Tool name',
    fieldLink: 'Official link',
    fieldCategory: 'Category',
    fieldDescZh: 'One-line intro in Chinese',
    fieldDescEn: 'One-line intro in English (optional)',
    submitButton: 'Submit on GitHub',
    submitNote: 'Submissions are reviewed — only tools with a working link are listed.',
    rankings: 'Rankings',
    rankingsSubtitle: 'AI tools ranked by monthly visits and domain traffic',
    rankingsMonthlyVisits: 'Monthly visits',
    rankingsOfficialUsers: 'Reported users',
    rankingsTrancoRank: 'Tranco global rank',
    rankingsNoVisits: 'No visit data',
    rankingsNoData: 'No public data',
    rankingsTop3: 'Top 3 by visits',
    rankingsMethodTitle: 'Data sources & notes',
    rankingsMethodVisits: 'Monthly visits: Toolify.ai monthly leaderboard, cross-checked with SimilarWeb, Nov 2026.',
    rankingsMethodTranco: 'Tools without visit data are ordered by Tranco global domain rank; products sharing a domain share its rank (e.g. Google, Microsoft).',
    rankingsMethodOfficial: 'Reported user counts come from vendor earnings, keynotes or third-party reports; each row uses its own metric (WAU / MAU / registered users), so they are not directly comparable.',
    rankingsMethodNote: 'Visits are third-party estimates of website traffic, not app usage — for reference only; data is refreshed monthly.',
    shareX: 'Share on X',
    shareNative: 'Share',
  },
}

interface LangContextValue {
  lang: Lang
  t: Dict
  setLang: (lang: Lang) => void
  toggleLang: () => void
}

interface ThemeContextValue {
  theme: Theme
  toggleTheme: () => void
}

const LangContext = createContext<LangContextValue>({
  lang: 'zh',
  t: dict.zh,
  setLang: () => {},
  toggleLang: () => {},
})

const ThemeContext = createContext<ThemeContextValue>({
  theme: 'light',
  toggleTheme: () => {},
})

export function useLang() {
  return useContext(LangContext)
}

export function useTheme() {
  return useContext(ThemeContext)
}

interface FavoritesContextValue {
  favorites: string[]
  toggleFavorite: (id: string) => void
  isFavorite: (id: string) => boolean
}

const FavoritesContext = createContext<FavoritesContextValue>({
  favorites: [],
  toggleFavorite: () => {},
  isFavorite: () => false,
})

export function useFavorites() {
  return useContext(FavoritesContext)
}

const LANG_KEY = 'next-navi-lang'
const THEME_KEY = 'next-navi-theme'
const FAVORITES_KEY = 'next-navi-favorites'

export default function Providers({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('zh')
  const [theme, setThemeState] = useState<Theme>('light')
  const [favorites, setFavorites] = useState<string[]>([])

  // Sync with localStorage / the pre-paint script in layout.tsx on first mount.
  useEffect(() => {
    try {
      const savedLang = window.localStorage.getItem(LANG_KEY)
      if (savedLang === 'zh' || savedLang === 'en') setLangState(savedLang)
    } catch {
      // localStorage unavailable (private mode, etc.) — keep defaults.
    }
    try {
      const savedTheme = window.localStorage.getItem(THEME_KEY)
      if (savedTheme === 'light' || savedTheme === 'dark') {
        setThemeState(savedTheme)
      } else if (document.documentElement.classList.contains('dark')) {
        setThemeState('dark')
      }
    } catch {
      // keep defaults
    }
    try {
      const savedFav = window.localStorage.getItem(FAVORITES_KEY)
      if (savedFav) {
        const parsed: unknown = JSON.parse(savedFav)
        if (Array.isArray(parsed)) setFavorites(parsed.filter((v): v is string => typeof v === 'string'))
      }
    } catch {
      // keep defaults
    }
  }, [])

  const setLang = (next: Lang) => {
    setLangState(next)
    try {
      window.localStorage.setItem(LANG_KEY, next)
    } catch {
      // ignore
    }
  }

  const toggleLang = () => setLang(lang === 'zh' ? 'en' : 'zh')

  const toggleTheme = () => {
    const next: Theme = theme === 'light' ? 'dark' : 'light'
    setThemeState(next)
    document.documentElement.classList.toggle('dark', next === 'dark')
    try {
      window.localStorage.setItem(THEME_KEY, next)
    } catch {
      // ignore
    }
  }

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => {
      const next = prev.includes(id) ? prev.filter((v) => v !== id) : [...prev, id]
      try {
        window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(next))
      } catch {
        // ignore
      }
      return next
    })
  }

  const isFavorite = (id: string) => favorites.includes(id)

  return (
    <LangContext.Provider value={{ lang, t: dict[lang], setLang, toggleLang }}>
      <ThemeContext.Provider value={{ theme, toggleTheme }}>
        <FavoritesContext.Provider value={{ favorites, toggleFavorite, isFavorite }}>
          {children}
        </FavoritesContext.Provider>
      </ThemeContext.Provider>
    </LangContext.Provider>
  )
}
