'use client'

import React from 'react'
import Link from 'next/link'
import { sectionTitle, cardDescription, type Card, type Section } from '../../../lib/navi'
import { useLang, useFavorites } from '../../providers'
import CardIcon from '../../components/CardIcon'

export default function CardDetail({ card, section }: { card: Card; section: Section }) {
  const { lang, t } = useLang()
  const { toggleFavorite, isFavorite } = useFavorites()
  const cardData = card
  const related = section.cards.filter((c) => c.id !== card.id).slice(0, 5)

  return (
    <div className="w-full min-h-screen flex justify-center bg-white dark:bg-zinc-950 mt-16">
      <div className="flex flex-col w-2/3 max-w-3xl py-8">
        <Link href="/" className="text-sm text-blue-600 dark:text-blue-400 mb-6">
          ← {t.backHome}
        </Link>
        {/* 第一行 */}
        <div className="flex flex-row items-center justify-start gap-4">
          <CardIcon card={cardData} size={100} />
          <div className="flex flex-col items-start justify-center">
            <p className="text-2xl font-bold">{cardData.name}</p>
            <p className="text-sm text-gray-500 dark:text-zinc-400 mt-1">
              {sectionTitle(section, lang)}
            </p>
            <div className="flex flex-wrap items-center gap-2 mt-4">
              <Link
                href={cardData.link}
                className="text-sm bg-blue-500 p-2 rounded-md text-white"
                target="_blank"
                rel="noopener noreferrer"
              >
                {t.visitSite} ↗
              </Link>
              <button
                type="button"
                onClick={() => toggleFavorite(cardData.id)}
                className={`text-sm p-2 rounded-md border ${isFavorite(cardData.id) ? 'bg-amber-400 border-amber-400 text-black' : 'border-slate-300 dark:border-zinc-700'}`}
              >
                {isFavorite(cardData.id) ? '★ ' : '☆ '}
                {isFavorite(cardData.id) ? t.unfavorite : t.favorite}
              </button>
            </div>
          </div>
        </div>
        {/* 描述 */}
        <div className="text-sm text-gray-500 dark:text-zinc-400 mt-6 leading-relaxed">
          {cardDescription(cardData, lang)}
        </div>

        {/* 同类推荐 */}
        {related.length > 0 && (
          <div className="mt-10">
            <p className="text-lg font-bold mb-4">{t.relatedTools}</p>
            <div className="flex flex-wrap gap-3">
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={`/card/${item.id}`}
                  className="rounded-lg border border-slate-200 dark:border-zinc-700 px-4 py-2 text-sm hover:border-blue-500"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
