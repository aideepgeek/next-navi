'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { useLang, type Lang } from '../../providers'
import { findCard } from '../../../lib/navi'
import CardIcon from '../../components/CardIcon'
import rankingsData from '../../../data/rankings.json'

interface Official {
  value: string
  metric: string
  source: string
  date: string
}

interface RankProduct {
  key: string
  cardId: string
  name: string
  link: string
  category: string
  categoryEn: string
  host: string
  tranco: number | null
  visits: number | null
  official: Official | null
  rank: number
}

const data = rankingsData as {
  generatedAt: string
  visitsMonth: string
  visitsSource: string
  trancoDate: string
  products: RankProduct[]
}

// visits are stored in millions. zh: 5200 -> 52亿, 680 -> 6.8亿, 29 -> 2900万.
// en: 5200 -> 5.2B, 680 -> 680M.
function trimNum(n: number): string {
  return String(parseFloat(n.toFixed(1)))
}

function formatVisits(v: number, lang: Lang): string {
  if (lang === 'en') return v >= 1000 ? `${trimNum(v / 1000)}B` : `${trimNum(v)}M`
  if (v >= 100) return `${trimNum(v / 100)}亿`
  return `${trimNum(v * 100)}万`
}

const medal = [
  'bg-gradient-to-br from-amber-400 to-yellow-500 text-amber-950 shadow-md shadow-amber-500/30',
  'bg-gradient-to-br from-zinc-300 to-zinc-400 text-zinc-800 shadow-md shadow-zinc-500/20',
  'bg-gradient-to-br from-amber-600 to-amber-700 text-amber-50 shadow-md shadow-amber-700/20',
]

export default function RankingsClient() {
  const { lang, t } = useLang()
  const [category, setCategory] = useState('all')

  const products = data.products
  const maxVisits = products[0]?.visits ?? 1

  const categories = useMemo(() => {
    const seen = new Map<string, { zh: string; en: string; count: number }>()
    for (const p of products) {
      const cur = seen.get(p.category)
      if (cur) cur.count += 1
      else seen.set(p.category, { zh: p.category, en: p.categoryEn, count: 1 })
    }
    return [...seen.entries()].map(([key, v]) => ({ key, ...v }))
  }, [products])

  const filtered =
    category === 'all' ? products : products.filter((p) => p.category === category)

  const top3 = products.slice(0, 3)

  return (
    <div className="min-h-screen w-full bg-white text-slate-900 dark:bg-zinc-950 dark:text-zinc-100">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-indigo-50/90 via-white to-white dark:from-indigo-950/40 dark:via-zinc-950 dark:to-zinc-950">
        <div aria-hidden className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-indigo-300/30 dark:bg-indigo-500/20 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute -top-16 right-1/4 h-72 w-72 rounded-full bg-fuchsia-300/30 dark:bg-fuchsia-500/15 blur-3xl" />
        <div className="relative container px-4 py-16 sm:py-20 mx-auto text-center">
          <div className="animate-fade-up flex justify-center">
            <span className="flex h-16 w-16 sm:h-[72px] sm:w-[72px] items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 via-violet-500 to-fuchsia-500 text-3xl sm:text-4xl shadow-lg shadow-indigo-500/30">
              🏆
            </span>
          </div>
          <h1 className="animate-fade-up mt-8 text-4xl md:text-5xl font-extrabold tracking-tight leading-tight bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-500 bg-clip-text text-transparent px-4">
            {t.rankings}
          </h1>
          <p className="animate-fade-up-delayed mt-4 text-base sm:text-lg md:text-xl text-slate-500 dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed px-4">
            {t.rankingsSubtitle}
          </p>
          <div className="animate-fade-up-delayed mt-6 inline-flex items-center gap-2 rounded-full border border-slate-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/80 px-4 py-1.5 text-sm text-slate-600 dark:text-zinc-300">
            <span className="font-semibold text-indigo-600 dark:text-indigo-300">{products.length}</span>
            {lang === 'en' ? 'products' : '个产品'}
            <span className="text-slate-300 dark:text-zinc-700">·</span>
            {lang === 'en'
              ? `${products.filter((p) => p.visits != null).length} with visit data`
              : `${products.filter((p) => p.visits != null).length} 个有访问量数据`}
          </div>
        </div>
      </section>

      <div className="container max-w-6xl px-4 mx-auto">
        {/* Top 3 podium */}
        <section className="pt-12 sm:pt-14">
          <div className="flex items-center gap-3 mb-6">
            <h2 className="text-2xl font-extrabold tracking-tight">{t.rankingsTop3}</h2>
            <span className="h-px flex-1 bg-slate-200 dark:bg-zinc-800" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
            {top3.map((p, i) => {
              const card = findCard(p.cardId)?.card
              return (
                <Link
                  key={p.key}
                  href={`/card/${p.cardId}`}
                  className="group rounded-2xl border border-slate-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 sm:p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-500/10 hover:border-indigo-300 dark:hover:border-indigo-700"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 dark:bg-indigo-950/60 ring-1 ring-indigo-100 dark:ring-indigo-900/60 overflow-hidden shrink-0">
                      {card && <CardIcon card={card} size={48} />}
                    </div>
                    <span className={`flex h-8 w-8 items-center justify-center rounded-full text-base font-black ${medal[i]}`}>
                      {i + 1}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-bold transition-colors group-hover:text-indigo-600 dark:group-hover:text-indigo-300">
                    {p.name}
                  </h3>
                  <p className="mt-1 flex items-baseline gap-1.5">
                    <span className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
                      {p.visits != null ? formatVisits(p.visits, lang) : '—'}
                    </span>
                    <span className="text-sm font-medium text-slate-400 dark:text-zinc-500">
                      {t.rankingsMonthlyVisits}
                    </span>
                  </p>
                  {p.official && (
                    <p className="mt-2 text-xs text-slate-500 dark:text-zinc-400">
                      {p.official.value} {p.official.metric} · {p.official.source} {p.official.date}
                    </p>
                  )}
                </Link>
              )
            })}
          </div>
        </section>

        {/* Category filter */}
        <div className="flex flex-wrap gap-2 pt-10 pb-6">
          <button
            type="button"
            onClick={() => setCategory('all')}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              category === 'all'
                ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-500/25'
                : 'border border-slate-200 dark:border-zinc-800 text-slate-600 dark:text-zinc-300 hover:border-indigo-300 dark:hover:border-indigo-700 hover:text-indigo-600 dark:hover:text-indigo-300'
            }`}
          >
            {t.allTools} · {products.length}
          </button>
          {categories.map((c) => (
            <button
              key={c.key}
              type="button"
              onClick={() => setCategory(c.key)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                category === c.key
                  ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-500/25'
                  : 'border border-slate-200 dark:border-zinc-800 text-slate-600 dark:text-zinc-300 hover:border-indigo-300 dark:hover:border-indigo-700 hover:text-indigo-600 dark:hover:text-indigo-300'
              }`}
            >
              {lang === 'en' ? c.en : c.zh} · {c.count}
            </button>
          ))}
        </div>

        {/* Full list */}
        <section className="rounded-3xl border border-slate-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm overflow-hidden">
          {filtered.map((p) => {
            const card = findCard(p.cardId)?.card
            const pct = p.visits != null ? Math.max(2, (p.visits / maxVisits) * 100) : 0
            return (
              <div key={p.key} className="px-4 sm:px-6 py-4 border-b border-slate-100 dark:border-zinc-800/80 last:border-b-0">
                <div className="flex items-center gap-3 sm:gap-4">
                  <span
                    className={`w-8 shrink-0 text-center text-lg font-extrabold tabular-nums ${
                      p.rank <= 3
                        ? 'bg-gradient-to-r from-indigo-600 to-fuchsia-500 bg-clip-text text-transparent'
                        : 'text-slate-400 dark:text-zinc-500'
                    }`}
                  >
                    {p.rank}
                  </span>
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-50 dark:bg-zinc-800 ring-1 ring-slate-200/80 dark:ring-zinc-700/60 overflow-hidden">
                    {card && <CardIcon card={card} size={48} />}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      <Link
                        href={`/card/${p.cardId}`}
                        className="font-bold hover:text-indigo-600 dark:hover:text-indigo-300 transition-colors"
                      >
                        {p.name}
                      </Link>
                      <span className="rounded-full bg-slate-100 dark:bg-zinc-800 px-2.5 py-0.5 text-xs text-slate-500 dark:text-zinc-400">
                        {lang === 'en' ? p.categoryEn : p.category}
                      </span>
                      {p.official && (
                        <span className="rounded-full bg-indigo-50 dark:bg-indigo-950/60 ring-1 ring-indigo-100 dark:ring-indigo-900/60 px-2.5 py-0.5 text-xs text-indigo-600 dark:text-indigo-300">
                          {p.official.value} {p.official.metric} · {p.official.source} {p.official.date}
                        </span>
                      )}
                    </div>
                    <a
                      href={p.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 block truncate text-xs text-slate-400 dark:text-zinc-500 hover:text-indigo-500 dark:hover:text-indigo-400"
                    >
                      {p.host} ↗
                    </a>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="text-base sm:text-lg font-extrabold tabular-nums">
                      {p.visits != null ? formatVisits(p.visits, lang) : '—'}
                    </p>
                    <p className="text-xs text-slate-400 dark:text-zinc-500">
                      {p.visits != null
                        ? t.rankingsMonthlyVisits
                        : t.rankingsNoVisits}
                    </p>
                    <p className="text-xs text-slate-400 dark:text-zinc-500 tabular-nums">
                      {p.tranco != null
                        ? `${t.rankingsTrancoRank} #${p.tranco.toLocaleString()}`
                        : t.rankingsNoData}
                    </p>
                  </div>
                </div>
                {p.visits != null && (
                  <div className="ml-11 sm:ml-12 mt-2.5 h-1 w-full rounded-full bg-slate-100 dark:bg-zinc-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                )}
              </div>
            )
          })}
        </section>

        {/* Methodology */}
        <section className="py-12 sm:py-16">
          <div className="rounded-3xl border border-slate-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm px-6 py-8 sm:p-10">
            <h2 className="text-2xl font-extrabold tracking-tight">{t.rankingsMethodTitle}</h2>
            <ul className="mt-5 space-y-3 text-sm sm:text-base text-slate-500 dark:text-zinc-400 leading-relaxed list-disc pl-5 marker:text-indigo-400">
              <li>{t.rankingsMethodVisits}</li>
              <li>{t.rankingsMethodTranco}</li>
              <li>{t.rankingsMethodOfficial}</li>
              <li>{t.rankingsMethodNote}</li>
            </ul>
            <p className="mt-6 text-xs text-slate-400 dark:text-zinc-500">
              {lang === 'en'
                ? `Data updated ${data.generatedAt} · visits ${data.visitsMonth} · Tranco list ${data.trancoDate} · refresh with scripts/build-rankings.mjs`
                : `数据更新于 ${data.generatedAt} · 月访问量 ${data.visitsMonth} · Tranco 榜单 ${data.trancoDate} · 用 scripts/build-rankings.mjs 刷新`}
            </p>
          </div>
        </section>
      </div>
    </div>
  )
}
