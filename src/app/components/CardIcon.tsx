'use client'

import { useState } from 'react'
import Image from 'next/image'
import type { Card } from '../../lib/navi'

/**
 * Card logo with fallbacks, in order:
 * 1. local image in public/img/ when the card has one;
 * 2. an explicit icon URL when the card sets one (e.g. a site's own
 *    favicon.ico, used when the favicon service has no good icon for it);
 * 3. the site's apple-touch-icon (usually 180px, much crisper than the
 *    16–32px favicon Google returns for many sites);
 * 4. Google's favicon service;
 * 5. a first-letter tile when no icon can be loaded.
 *
 * Google's service returns a tiny 16px generic globe (or 404) for sites it
 * has no icon for, which looks blurry when upscaled — that is why the
 * apple-touch-icon step comes before it.
 */
export default function CardIcon({ card, size = 60 }: { card: Card; size?: number }) {
  const [stage, setStage] = useState(0)

  if (card.img) {
    // next/image does not optimize SVGs; serve those directly.
    if (card.img.endsWith('.svg')) {
      // eslint-disable-next-line @next/next/no-img-element
      return <img src={`/img/${card.img}`} alt={card.name} width={size} height={size} className="rounded-lg" loading="lazy" />
    }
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

  if (card.icon && stage === 0) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={card.icon}
        alt={card.name}
        width={size}
        height={size}
        className="rounded-lg"
        loading="lazy"
        onError={() => setStage(1)}
      />
    )
  }

  if (host && stage === 0) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={`https://${host}/apple-touch-icon.png`}
        alt={card.name}
        width={size}
        height={size}
        className="rounded-lg"
        loading="lazy"
        onError={() => setStage(1)}
      />
    )
  }

  if (host && stage === 1) {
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
        onError={() => setStage(2)}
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
