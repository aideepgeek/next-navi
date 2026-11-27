'use client'

import { useParams } from 'next/navigation'
import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { findCard, sectionTitle, cardDescription } from '../../../lib/navi'
import { useLang } from '../../providers'

const CardPage = () => {
  const params = useParams()
  const cardId = params.card_id as string
  const { lang, t } = useLang()

  const found = findCard(cardId)
  const cardData = found?.card
  const section = found?.section
  const related = section?.cards.filter((c) => c.id !== cardId).slice(0, 5) ?? []

  if (!cardData) {
    return (
      <div className="w-full min-h-screen flex flex-col items-center justify-center gap-4 bg-white dark:bg-zinc-950">
        <p className="text-lg">{t.noResults}</p>
        <Link href="/" className="text-sm bg-blue-500 p-2 rounded-md text-white">
          {t.backHome}
        </Link>
      </div>
    )
  }

  return (
    <div className="w-full min-h-screen flex justify-center bg-white dark:bg-zinc-950 mt-16">
      <div className="flex flex-col w-2/3 max-w-3xl py-8">
        <Link href="/" className="text-sm text-blue-600 dark:text-blue-400 mb-6">
          ← {t.backHome}
        </Link>
        {/* 第一行 */}
        <div className="flex flex-row items-center justify-start gap-4">
          {cardData.img ? (
            <Image
              src={`/img/${cardData.img}`}
              alt={cardData.name}
              width={100}
              height={100}
              className="rounded-lg"
            />
          ) : (
            <span className="flex h-[100px] w-[100px] items-center justify-center rounded-lg bg-blue-100 text-4xl font-bold text-blue-700 dark:bg-blue-900 dark:text-blue-200">
              {cardData.name.charAt(0)}
            </span>
          )}
          <div className="flex flex-col items-start justify-center">
            <p className="text-2xl font-bold">{cardData.name}</p>
            {section && (
              <p className="text-sm text-gray-500 dark:text-zinc-400 mt-1">
                {sectionTitle(section, lang)}
              </p>
            )}
            <Link
              href={cardData.link}
              className="text-sm bg-blue-500 mt-4 p-2 rounded-md text-white"
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.visitSite} ↗
            </Link>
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

export default CardPage
