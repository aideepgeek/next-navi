'use client'

import { useEffect, useMemo, useRef, useState } from "react";

import Link from "next/link";
import { sections, sectionTitle, cardDescription, sectionSlug } from "../lib/navi";
import { useLang, useFavorites } from "./providers";
import CardIcon from "./components/CardIcon";

export default function Home() {
  const { lang, t } = useLang()
  const { favorites, toggleFavorite, isFavorite } = useFavorites()
  const [search, setSearch] = useState('')
  const [onlyFavorites, setOnlyFavorites] = useState(false)
  const [showBackTop, setShowBackTop] = useState(false)
  const searchRef = useRef<HTMLInputElement>(null)

  const query = search.trim().toLowerCase()
  const totalCount = sections.reduce((n, s) => n + s.cards.length, 0)

  // Press "/" anywhere to focus the search box.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== '/') return
      const el = document.activeElement
      if (el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA')) return
      e.preventDefault()
      searchRef.current?.focus()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // Back-to-top button appears after scrolling down.
  useEffect(() => {
    const onScroll = () => setShowBackTop(window.scrollY > 600)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Live search across names and descriptions (both languages).
  // Empty query shows everything; no separate "search" click needed.
  const filteredSections = useMemo(() => {
    const base = onlyFavorites
      ? sections
          .map((s) => ({ ...s, cards: s.cards.filter((c) => favorites.includes(c.id)) }))
          .filter((s) => s.cards.length > 0)
      : sections
    if (!query) return base
    const out = []
    for (const section of base) {
      const sectionMatches =
        section.title.toLowerCase().includes(query) ||
        section.title_en.toLowerCase().includes(query)
      const cards = section.cards.filter(
        (card) =>
          sectionMatches ||
          card.name.toLowerCase().includes(query) ||
          card.description.toLowerCase().includes(query) ||
          card.description_en.toLowerCase().includes(query),
      )
      if (cards.length > 0) out.push({ ...section, cards })
    }
    return out
  }, [query, onlyFavorites, favorites])

  const resultCount = filteredSections.reduce((n, s) => n + s.cards.length, 0)

  return (
    <div className="min-h-screen w-full scroll-auto bg-white text-slate-900 dark:bg-zinc-950 dark:text-zinc-100">
      {/* Hero + 搜索栏 */}
      <div className="relative w-full overflow-hidden bg-gradient-to-b from-indigo-50/90 via-white to-white dark:from-indigo-950/40 dark:via-zinc-950 dark:to-zinc-950">
        <div aria-hidden className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-indigo-300/30 dark:bg-indigo-500/20 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute -top-16 right-1/4 h-72 w-72 rounded-full bg-fuchsia-300/30 dark:bg-fuchsia-500/15 blur-3xl" />
        <div className="relative flex flex-col justify-center items-center px-4 pt-14 pb-10">
          <p className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-indigo-200 dark:border-indigo-800 bg-white/70 dark:bg-zinc-900/70 px-3.5 py-1 text-xs font-semibold text-indigo-600 dark:text-indigo-300 shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 animate-pulse" />
            {totalCount} {t.statTools} · {sections.length} {t.statCategories} · {t.statBilingual}
          </p>
          <h1 className="animate-fade-up mt-5 text-center text-4xl md:text-5xl font-extrabold tracking-tight leading-tight bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-500 bg-clip-text text-transparent">
            {t.searchTitle}
          </h1>
          <form
            className="animate-fade-up-delayed relative w-full max-w-2xl mt-7"
            onSubmit={(e) => e.preventDefault()}
          >
            <svg
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 size-5 text-slate-400"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              aria-hidden
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
            </svg>
            <input
              ref={searchRef}
              className="h-14 w-full rounded-2xl border border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 pl-12 pr-16 text-base shadow-xl shadow-indigo-500/10 outline-none placeholder:text-slate-400 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-500/15 transition-shadow"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t.searchPlaceholder}
              aria-label={t.searchTitle}
            />
            {query ? (
              <button
                type="button"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-slate-100 dark:bg-zinc-800 px-3 py-1 text-sm text-slate-500 dark:text-zinc-400 hover:bg-slate-200 dark:hover:bg-zinc-700 transition-colors"
                onClick={() => setSearch('')}
              >
                {t.clearSearch}
              </button>
            ) : (
              <kbd className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 rounded-md border border-slate-200 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-800 px-2 py-0.5 text-xs font-semibold text-slate-400">
                /
              </kbd>
            )}
          </form>
          {/* 全部 / 我的收藏 */}
          <div className="flex gap-2 mt-5">
            <button
              type="button"
              onClick={() => setOnlyFavorites(false)}
              className={`h-9 rounded-full px-4 text-sm font-medium border transition-all ${onlyFavorites ? 'border-slate-200 dark:border-zinc-700 text-slate-600 dark:text-zinc-300 hover:border-indigo-300' : 'bg-indigo-600 border-indigo-600 text-white shadow-md shadow-indigo-500/30'}`}
            >
              {t.allTools} ({totalCount})
            </button>
            <button
              type="button"
              onClick={() => setOnlyFavorites(true)}
              className={`h-9 rounded-full px-4 text-sm font-medium border transition-all ${onlyFavorites ? 'bg-amber-400 border-amber-400 text-black shadow-md shadow-amber-400/30' : 'border-slate-200 dark:border-zinc-700 text-slate-600 dark:text-zinc-300 hover:border-amber-300'}`}
            >
              ★ {t.favorites} ({favorites.length})
            </button>
          </div>
          {query && (
            <p className="mt-4 text-sm text-slate-500 dark:text-zinc-400">
              {t.resultsFor} {resultCount} {t.resultsUnit}
            </p>
          )}
        </div>
      </div>

      {/* 工具分类 */}
      <div className="pb-8">
        {filteredSections.length === 0 ? (
          <div className="text-center py-20 px-4">
            <svg
              className="mx-auto size-12 text-slate-300 dark:text-zinc-600"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              aria-hidden
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
            </svg>
            <p className="text-lg font-semibold mt-4">
              {onlyFavorites && !query ? t.favoritesEmpty : t.noResults}
            </p>
            <p className="text-sm text-slate-500 dark:text-zinc-400 mt-2">{t.noResultsHint}</p>
          </div>
        ) : (
          filteredSections.map((section) => (
            <div
              className="w-full flex flex-col scroll-mt-24"
              id={section.title}
              key={section.title}
            >
              <div className="flex items-center gap-3 mt-8 mb-1 px-4">
                <h2 className="text-2xl font-extrabold tracking-tight">
                  {sectionTitle(section, lang)}
                </h2>
                <span className="rounded-full bg-indigo-50 dark:bg-indigo-950/60 px-2.5 py-0.5 text-xs font-semibold text-indigo-600 dark:text-indigo-300">
                  {section.cards.length}
                </span>
                <span className="h-px flex-1 bg-slate-200 dark:bg-zinc-800" />
                <Link
                  href={`/category/${sectionSlug(section)}`}
                  className="shrink-0 text-sm font-medium text-slate-400 dark:text-zinc-500 hover:text-indigo-600 dark:hover:text-indigo-300 transition-colors"
                >
                  {lang === 'en' ? 'View all →' : '查看全部 →'}
                </Link>
              </div>
              <div className="flex flex-row w-full flex-wrap">
                {section.cards.map((card) => (
                  <div
                    className="relative h-32 w-full sm:w-1/2 lg:w-1/5 p-3"
                    key={card.id}
                  >
                    <Link
                      href={`/card/${card.id}`}
                      className="group block h-full w-full"
                    >
                      <div className="h-full w-full bg-white dark:bg-zinc-900 rounded-2xl flex flex-row flex-wrap items-center border border-slate-200/80 dark:border-zinc-800 shadow-sm transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-xl group-hover:shadow-indigo-500/10 group-hover:border-indigo-300 dark:group-hover:border-indigo-700">
                        <div className="w-2/5 flex items-center justify-center">
                          <div className="flex h-[72px] w-[72px] items-center justify-center rounded-xl bg-slate-50 dark:bg-zinc-800 ring-1 ring-slate-100 dark:ring-zinc-700/60 transition-transform duration-300 group-hover:scale-105">
                            <CardIcon card={card} />
                          </div>
                        </div>
                        <div className="flex flex-col w-3/5 p-2 pr-3">
                          <p className="text-sm lg:text-base font-bold line-clamp-1 transition-colors group-hover:text-indigo-600 dark:group-hover:text-indigo-300">
                            {card.name}
                          </p>
                          <p className="text-xs lg:text-sm line-clamp-2 text-slate-500 dark:text-zinc-400 mt-0.5">
                            {cardDescription(card, lang)}
                          </p>
                        </div>
                      </div>
                    </Link>
                    <button
                      type="button"
                      onClick={() => toggleFavorite(card.id)}
                      title={isFavorite(card.id) ? t.unfavorite : t.favorite}
                      aria-label={`${isFavorite(card.id) ? t.unfavorite : t.favorite}: ${card.name}`}
                      className={`absolute top-5 right-5 text-xl leading-none transition-colors ${isFavorite(card.id) ? 'text-amber-400' : 'text-slate-300 dark:text-zinc-600 hover:text-amber-400'}`}
                    >
                      {isFavorite(card.id) ? '★' : '☆'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>

      {/* 回到顶部 */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label={t.backToTop}
        title={t.backToTop}
        className={`fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-indigo-600 to-violet-600 text-lg text-white shadow-lg shadow-indigo-500/30 transition-all duration-300 hover:scale-110 ${showBackTop ? 'opacity-100 translate-y-0' : 'pointer-events-none opacity-0 translate-y-4'}`}
      >
        ↑
      </button>
    </div>
  );
}
