'use client'

import { useState } from 'react'
import Image from 'next/image'
import type { Card } from '../../lib/navi'

/**
 * Card logo with two fallbacks:
 * 1. local image in public/img/ when the card has one;
 * 2. the site's favicon via Google's favicon service;
 * 3. a first-letter tile when the favicon is unavailable.
 */
export default function CardIcon({ card, size = 60 }: { card: Card; size?: number }) {
  const [faviconFailed, setFaviconFailed] = useState(false)

  if (card.img) {
    return (
      <Image
        src={`/img/${card.img}`}
        alt={card.name}
        width={size}
        height={size}
        className="rounded-lg"
      />
    )
  }

  let host = ''
  try {
    host = new URL(card.link).hostname
  } catch {
    host = ''
  }

  if (host && !faviconFailed) {
    return (
      // Plain <img>: favicons are tiny and already compressed; no need to
      // route them through Next's optimizer.
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={`https://www.google.com/s2/favicons?domain=${host}&sz=128`}
        alt={card.name}
        width={size}
        height={size}
        className="rounded-lg"
        loading="lazy"
        onError={() => setFaviconFailed(true)}
      />
    )
  }

  return (
    <span
      style={{ width: size, height: size }}
      className={`flex items-center justify-center rounded-lg bg-blue-100 font-bold text-blue-700 dark:bg-blue-900 dark:text-blue-200 ${size >= 100 ? 'text-4xl' : 'text-2xl'}`}
    >
      {card.name.charAt(0)}
    </span>
  )
}
