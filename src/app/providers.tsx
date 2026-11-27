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

const LANG_KEY = 'next-navi-lang'
const THEME_KEY = 'next-navi-theme'

export default function Providers({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('zh')
  const [theme, setThemeState] = useState<Theme>('light')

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

  return (
    <LangContext.Provider value={{ lang, t: dict[lang], setLang, toggleLang }}>
      <ThemeContext.Provider value={{ theme, toggleTheme }}>
        {children}
      </ThemeContext.Provider>
    </LangContext.Provider>
  )
}
