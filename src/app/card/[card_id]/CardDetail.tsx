'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { sectionTitle, cardDescription, type Card, type Section } from '../../../lib/navi'
import { useLang, useFavorites } from '../../providers'
import CardIcon from '../../components/CardIcon'

export default function CardDetail({ card, section }: { card: Card; section: Section }) {
  const { lang, t } = useLang()
  const { toggleFavorite, isFavorite } = useFavorites()
  const [copied, setCopied] = useState(false)
  const [canNativeShare, setCanNativeShare] = useState(false)
  const cardData = card
  const related = section.cards.filter((c) => c.id !== card.id).slice(0, 5)

  useEffect(() => {
    setCanNativeShare(typeof navigator !== 'undefined' && 'share' in navigator)
  }, [])

  const handleShareX = () => {
    const url = window.location.href
    const text = `${cardData.name} | AI导航站`
    window.open(
      `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`,
      '_blank',
      'noopener,noreferrer',
    )
  }

  const handleNativeShare = async () => {
    try {
      await navigator.share({
        title: `${cardData.name} | AI导航站`,
        text: cardDescription(cardData, lang),
        url: window.location.href,
      })
    } catch {
      // user dismissed the share sheet — no-op
    }
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // clipboard unavailable — no-op
    }
  }

  return (
    <div className="w-full min-h-screen flex justify-center bg-white dark:bg-zinc-950 mt-16">
      <div className="flex flex-col w-full max-w-3xl px-4 py-10">
        <Link
          href="/"
          className="self-start rounded-full border border-slate-200 dark:border-zinc-800 px-3.5 py-1.5 text-sm font-medium text-slate-600 dark:text-zinc-300 hover:border-indigo-300 dark:hover:border-indigo-700 hover:text-indigo-600 dark:hover:text-indigo-300 transition-colors mb-6"
        >
          ← {t.backHome}
        </Link>

        {/* 头部卡片 */}
        <div className="rounded-3xl border border-slate-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row items-start gap-5">
            <div className="flex h-[104px] w-[104px] shrink-0 items-center justify-center rounded-2xl bg-slate-50 dark:bg-zinc-800 ring-1 ring-slate-100 dark:ring-zinc-700/60">
              <CardIcon card={cardData} size={100} />
            </div>
            <div className="flex flex-col items-start justify-center min-w-0">
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">{cardData.name}</h1>
              <span className="mt-2 rounded-full bg-indigo-50 dark:bg-indigo-950/60 px-2.5 py-1 text-xs font-semibold text-indigo-600 dark:text-indigo-300">
                {sectionTitle(section, lang)}
              </span>
              <div className="flex flex-wrap items-center gap-2 mt-5">
                <Link
                  href={cardData.link}
                  className="text-sm font-semibold bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-2.5 rounded-xl text-white shadow-lg shadow-indigo-500/25 hover:opacity-90 transition-opacity"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t.visitSite} ↗
                </Link>
                <button
                  type="button"
                  onClick={() => toggleFavorite(cardData.id)}
                  className={`text-sm font-medium px-4 py-2.5 rounded-xl border transition-colors ${isFavorite(cardData.id) ? 'bg-amber-400 border-amber-400 text-black shadow-md shadow-amber-400/25' : 'border-slate-200 dark:border-zinc-700 hover:border-amber-300 dark:hover:border-amber-500'}`}
                >
                  {isFavorite(cardData.id) ? '★ ' : '☆ '}
                  {isFavorite(cardData.id) ? t.unfavorite : t.favorite}
                </button>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="text-sm font-medium px-4 py-2.5 rounded-xl border border-slate-200 dark:border-zinc-700 hover:border-indigo-300 dark:hover:border-indigo-700 hover:text-indigo-600 dark:hover:text-indigo-300 transition-colors"
                >
                  {copied ? `✓ ${t.copied}` : t.copyLink}
                </button>
                <button
                  type="button"
                  onClick={handleShareX}
                  className="text-sm font-medium px-4 py-2.5 rounded-xl border border-slate-200 dark:border-zinc-700 hover:border-indigo-300 dark:hover:border-indigo-700 hover:text-indigo-600 dark:hover:text-indigo-300 transition-colors"
                >
                  𝕏 {t.shareX}
                </button>
                {canNativeShare && (
                  <button
                    type="button"
                    onClick={handleNativeShare}
                    className="text-sm font-medium px-4 py-2.5 rounded-xl border border-slate-200 dark:border-zinc-700 hover:border-indigo-300 dark:hover:border-indigo-700 hover:text-indigo-600 dark:hover:text-indigo-300 transition-colors"
                  >
                    {t.shareNative}
                  </button>
                )}
              </div>
            </div>
          </div>
          {/* 描述 */}
          <p className="text-base text-slate-600 dark:text-zinc-300 mt-6 leading-relaxed">
            {cardDescription(cardData, lang)}
          </p>
        </div>

        {/* 同类推荐 */}
        {related.length > 0 && (
          <div className="mt-10">
            <div className="flex items-center gap-3 mb-4">
              <h2 className="text-lg font-extrabold tracking-tight">{t.relatedTools}</h2>
              <span className="h-px flex-1 bg-slate-200 dark:bg-zinc-800" />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={`/card/${item.id}`}
                  className="group rounded-2xl border border-slate-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-4 py-3 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-indigo-500/10 hover:border-indigo-300 dark:hover:border-indigo-700"
                >
                  <p className="text-sm font-bold line-clamp-1 transition-colors group-hover:text-indigo-600 dark:group-hover:text-indigo-300">
                    {item.name}
                  </p>
                  <p className="text-xs text-slate-400 dark:text-zinc-500 mt-1">
                    {sectionTitle(section, lang)}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
