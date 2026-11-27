'use client'

import React from 'react'
import { Disclosure, DisclosureButton, DisclosurePanel } from '@headlessui/react'
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'
import CategoryIcon from '@mui/icons-material/Category'
import DarkModeIcon from '@mui/icons-material/DarkMode'
import LightModeIcon from '@mui/icons-material/LightMode'
import TranslateIcon from '@mui/icons-material/Translate'
import Link from 'next/link'
import { useLang, useTheme } from '../providers'

export default function Header() {
  const { lang, t, toggleLang } = useLang()
  const { theme, toggleTheme } = useTheme()

  const navigation = [
    { name: t.home, href: '/', external: false },
    { name: t.aiDaily, href: 'https://aideepgeek.github.io/ai-daily/', external: true },
    { name: t.themeHub, href: 'https://theme-hub-six.vercel.app/', external: true },
    { name: t.submitTool, href: '/submit', external: false },
    { name: t.about, href: '/about', external: false },
  ]

  return (
    <Disclosure as="nav" className="bg-gray-800 dark:bg-zinc-950 dark:border-b dark:border-zinc-800 w-full fixed z-50">
      {/* No max-w-7xl cap here: the bar spans the full viewport width so the
          language / theme toggles sit at the far right edge. */}
      <div className="w-full px-4 sm:px-6">
        <div className="relative flex h-16 items-center">
          <div className="absolute inset-y-0 left-0 flex items-center sm:hidden">
            {/* Mobile menu button*/}
            <DisclosureButton className="group relative inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:bg-white/5 hover:text-white focus:outline-2 focus:-outline-offset-1 focus:outline-indigo-500">
              <span className="absolute -inset-0.5" />
              <span className="sr-only">Open main menu</span>
              <Bars3Icon aria-hidden="true" className="block size-6 group-data-open:hidden" />
              <XMarkIcon aria-hidden="true" className="hidden size-6 group-data-open:block" />
            </DisclosureButton>
          </div>
          <div className="flex flex-1 items-center justify-center sm:items-stretch sm:justify-start">
            <Link
              href="/"
              className="flex w-auto sm:w-64 justify-center items-center gap-2 shrink-0"
            >
              <CategoryIcon className="h-10 w-10 bg-white rounded-full p-0.5" />
              <span className="text-xl sm:text-2xl font-bold text-white">
                {lang === 'en' ? 'AI Nav' : 'AI导航站'}
              </span>
            </Link>
            <div className="hidden sm:flex">
              <div className="flex space-x-4">
                {navigation.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    className="text-gray-300 hover:bg-white/5 hover:text-white rounded-md px-3 py-2 text-md font-medium"
                  >
                    {item.name}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Pushed to the far right with ml-auto; nothing sits beyond it. */}
          <div className="ml-auto flex shrink-0 items-center gap-1">
            {/* Language toggle: 中文 / EN */}
            <button
              type="button"
              onClick={toggleLang}
              title={lang === 'zh' ? 'Switch to English' : '切换到中文'}
              className="inline-flex items-center gap-1 rounded-md px-2 py-2 text-sm font-medium text-gray-300 hover:bg-white/5 hover:text-white"
            >
              <TranslateIcon className="size-5" />
              <span>{t.language}</span>
            </button>
            {/* Theme toggle: light / dark */}
            <button
              type="button"
              onClick={toggleTheme}
              title={theme === 'light' ? '切换到深色模式 / Switch to dark mode' : '切换到浅色模式 / Switch to light mode'}
              className="inline-flex items-center rounded-md p-2 text-gray-300 hover:bg-white/5 hover:text-white"
            >
              <span className="sr-only">Toggle theme</span>
              {theme === 'light' ? (
                <DarkModeIcon className="size-5" />
              ) : (
                <LightModeIcon className="size-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      <DisclosurePanel className="sm:hidden">
        <div className="space-y-1 px-2 pt-2 pb-3">
          {navigation.map((item) => (
            <DisclosureButton
              key={item.name}
              as="a"
              href={item.href}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noopener noreferrer' : undefined}
              className="block rounded-md px-3 py-2 text-base font-medium text-gray-300 hover:bg-white/5 hover:text-white"
            >
              {item.name}
            </DisclosureButton>
          ))}
        </div>
      </DisclosurePanel>
    </Disclosure>
  )
}
