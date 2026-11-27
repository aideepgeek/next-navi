'use client'

import React from 'react'
import { sisterProjects } from '../../lib/navi'
import { useLang } from '../providers'

const Footer = () => {
  const { lang, t } = useLang()
  const year = new Date().getFullYear()

  return (
    <footer className="w-full border-t border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
      <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-center md:text-left">
          <p className="font-bold text-slate-800 dark:text-zinc-100">
            {lang === 'en' ? 'AI Nav' : 'AI导航站'}
          </p>
          <p className="text-sm text-slate-500 dark:text-zinc-400 mt-1">{t.footerTagline}</p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-5 text-sm">
          {sisterProjects.map((project) => (
            <a
              key={project.name}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-600 dark:text-zinc-300 hover:text-blue-600 dark:hover:text-blue-400"
            >
              {project.name}
            </a>
          ))}
        </div>
        <p className="text-sm text-slate-500 dark:text-zinc-400">
          Copyright © {year} DeepGeekAI
        </p>
      </div>
    </footer>
  )
}

export default Footer
