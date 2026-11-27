'use client'

import React from 'react'
import { sisterProjects } from '../../lib/navi'
import { useLang } from '../providers'

const Footer = () => {
  const { lang, t } = useLang()
  const year = new Date().getFullYear()

  return (
    <footer className="w-full bg-white dark:bg-zinc-950">
      <div className="h-px w-full bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500" />
      <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left">
          <p className="flex items-center justify-center md:justify-start gap-2 font-extrabold tracking-tight text-slate-800 dark:text-zinc-100">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 via-violet-500 to-fuchsia-500 text-sm font-black text-white">
              ✦
            </span>
            {lang === 'en' ? 'AI Nav' : 'AI导航站'}
          </p>
          <p className="text-sm text-slate-500 dark:text-zinc-400 mt-2">{t.footerTagline}</p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2 text-sm">
          {sisterProjects.map((project) => (
            <a
              key={project.name}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-slate-200 dark:border-zinc-800 px-3.5 py-1.5 text-slate-600 dark:text-zinc-300 hover:border-indigo-300 dark:hover:border-indigo-700 hover:text-indigo-600 dark:hover:text-indigo-300 transition-colors"
            >
              {project.name}
            </a>
          ))}
        </div>
        <p className="text-sm text-slate-400 dark:text-zinc-500">
          Copyright © {year} DeepGeekAI
        </p>
      </div>
    </footer>
  )
}

export default Footer
