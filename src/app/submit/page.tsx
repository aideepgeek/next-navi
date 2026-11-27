'use client'

import { useState, type FormEvent } from 'react'
import Link from 'next/link'
import { sections, sectionTitle } from '../../lib/navi'
import { useLang } from '../providers'

export default function SubmitPage() {
  const { lang, t } = useLang()
  const [name, setName] = useState('')
  const [link, setLink] = useState('')
  const [category, setCategory] = useState(sections[0]?.title ?? '')
  const [descZh, setDescZh] = useState('')
  const [descEn, setDescEn] = useState('')

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const title = `[工具提交] ${name.trim()}`
    const body = [
      `**名称 / Name:** ${name.trim()}`,
      `**链接 / Link:** ${link.trim()}`,
      `**分类 / Category:** ${category}`,
      `**中文介绍:** ${descZh.trim() || '-'}`,
      `**英文介绍 / English:** ${descEn.trim() || '-'}`,
      '',
      '（由 next-navi 提交页生成，请站长核实链接可用后再收录）',
    ].join('\n')
    const url = `https://github.com/aideepgeek/next-navi/issues/new?title=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  const inputCls =
    'w-full rounded-xl border border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 p-2.5 outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-500/15 transition-shadow'

  return (
    <div className="w-full min-h-screen flex justify-center bg-white dark:bg-zinc-950">
      <div className="flex flex-col w-full max-w-xl px-4 py-10">
        <Link href="/" className="text-sm text-blue-600 dark:text-blue-400 mb-6">
          ← {t.backHome}
        </Link>
        <h1 className="text-2xl font-bold">{t.submitTitle}</h1>
        <p className="text-sm text-gray-500 dark:text-zinc-400 mt-2 leading-relaxed">
          {t.submitDesc}
        </p>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-6">
          <label className="flex flex-col gap-1 text-sm font-medium">
            {t.fieldName}
            <input
              className={inputCls}
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              maxLength={60}
              placeholder="ChatGPT"
            />
          </label>
          <label className="flex flex-col gap-1 text-sm font-medium">
            {t.fieldLink}
            <input
              className={inputCls}
              value={link}
              onChange={(e) => setLink(e.target.value)}
              required
              type="url"
              placeholder="https://example.com"
            />
          </label>
          <label className="flex flex-col gap-1 text-sm font-medium">
            {t.fieldCategory}
            <select
              className={inputCls}
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {sections.map((s) => (
                <option key={s.title} value={s.title}>
                  {sectionTitle(s, lang)}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1 text-sm font-medium">
            {t.fieldDescZh}
            <input
              className={inputCls}
              value={descZh}
              onChange={(e) => setDescZh(e.target.value)}
              required
              maxLength={200}
              placeholder="一句话介绍这个工具"
            />
          </label>
          <label className="flex flex-col gap-1 text-sm font-medium">
            {t.fieldDescEn}
            <input
              className={inputCls}
              value={descEn}
              onChange={(e) => setDescEn(e.target.value)}
              maxLength={200}
              placeholder="One-line introduction in English"
            />
          </label>
          <button
            type="submit"
            className="h-11 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-semibold mt-2 shadow-lg shadow-indigo-500/25 hover:opacity-90 transition-opacity"
          >
            {t.submitButton} ↗
          </button>
          <p className="text-xs text-gray-500 dark:text-zinc-400">{t.submitNote}</p>
        </form>
      </div>
    </div>
  )
}
