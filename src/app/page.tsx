'use client'

import { useMemo, useState } from "react";

import Link from "next/link";
import { sections, sectionTitle, cardDescription, type Card } from "../lib/navi";
import { useLang, useFavorites } from "./providers";
import CardIcon from "./components/CardIcon";

export default function Home() {
  const { lang, t } = useLang()
  const { favorites, toggleFavorite, isFavorite } = useFavorites()
  const [search, setSearch] = useState('')
  const [onlyFavorites, setOnlyFavorites] = useState(false)

  const query = search.trim().toLowerCase()
  const totalCount = sections.reduce((n, s) => n + s.cards.length, 0)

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
      {/* 搜索栏 */}
      <div className="w-full h-64 flex flex-col justify-center items-center px-4">
        <p className="text-lg font-medium">{t.searchTitle}</p>
        <form
          className="flex flex-row justify-center items-center w-full max-w-2xl mt-4 gap-2"
          onSubmit={(e) => e.preventDefault()}
        >
          <input
            className="flex-1 h-10 rounded-md border-2 border-gray-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 p-2 outline-none focus:border-blue-500"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.searchPlaceholder}
            aria-label={t.searchTitle}
          />
          {query && (
            <button
              type="button"
              className="h-10 rounded-md border border-gray-300 dark:border-zinc-700 px-4"
              onClick={() => setSearch('')}
            >
              {t.clearSearch}
            </button>
          )}
        </form>
        {/* 全部 / 我的收藏 */}
        <div className="flex gap-2 mt-4">
          <button
            type="button"
            onClick={() => setOnlyFavorites(false)}
            className={`h-9 rounded-full px-4 text-sm font-medium border ${onlyFavorites ? 'border-gray-300 dark:border-zinc-700' : 'bg-blue-500 border-blue-500 text-white'}`}
          >
            {t.allTools} ({totalCount})
          </button>
          <button
            type="button"
            onClick={() => setOnlyFavorites(true)}
            className={`h-9 rounded-full px-4 text-sm font-medium border ${onlyFavorites ? 'bg-amber-400 border-amber-400 text-black' : 'border-gray-300 dark:border-zinc-700'}`}
          >
            ★ {t.favorites} ({favorites.length})
          </button>
        </div>
        {query && (
          <p className="mt-3 text-sm text-gray-500 dark:text-zinc-400">
            {t.resultsFor} {resultCount} {t.resultsUnit}
          </p>
        )}
      </div>

      {/* 工具分类 */}
      <div>
        {filteredSections.length === 0 ? (
          <div className="text-center py-16 px-4">
            <p className="text-lg font-medium">
              {onlyFavorites && !query ? t.favoritesEmpty : t.noResults}
            </p>
            <p className="text-sm text-gray-500 dark:text-zinc-400 mt-2">{t.noResultsHint}</p>
          </div>
        ) : (
          filteredSections.map((section) => (
            <div
              className="w-full flex flex-col"
              id={section.title}
              key={section.title}
            >
              <p className="text-2xl font-bold mt-4 ml-4">
                {sectionTitle(section, lang)}
              </p>
              <div className="flex flex-row w-full flex-wrap">
                {section.cards.map((card) => (
                  <div
                    className="relative h-32 w-full sm:w-1/2 lg:w-1/5 p-4"
                    key={card.id}
                  >
                    <Link
                      href={`/card/${card.id}`}
                      className="block h-full w-full"
                    >
                      <div className="h-full w-full bg-white dark:bg-zinc-800 rounded-lg flex flex-row flex-wrap items-center border border-slate-100 dark:border-zinc-700 shadow-sm hover:shadow-md transition-shadow">
                        <div className="w-2/5 flex items-center justify-center">
                          <CardIcon card={card} />
                        </div>
                        <div className="flex flex-col w-3/5 p-2">
                          <p className="text-xs lg:text-lg font-bold line-clamp-1">
                            {card.name}
                          </p>
                          <p className="text-xs lg:text-sm line-clamp-2 text-gray-500 dark:text-zinc-400">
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
                      className={`absolute top-6 right-6 text-xl leading-none ${isFavorite(card.id) ? 'text-amber-400' : 'text-gray-300 dark:text-zinc-600 hover:text-amber-400'}`}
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
    </div>
  );
}
