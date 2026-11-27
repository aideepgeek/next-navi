'use client'

import React, { useEffect, useState } from 'react'
import WhatshotIcon from '@mui/icons-material/Whatshot'
import ChatIcon from '@mui/icons-material/Chat'
import EditNoteIcon from '@mui/icons-material/EditNote'
import CodeIcon from '@mui/icons-material/Code'
import BrushIcon from '@mui/icons-material/Brush'
import AnnouncementIcon from '@mui/icons-material/Announcement'
import DeviceHubIcon from '@mui/icons-material/DeviceHub'
import PsychologyAltIcon from '@mui/icons-material/PsychologyAlt'
import SearchIcon from '@mui/icons-material/Search'
import SmartDisplayIcon from '@mui/icons-material/SmartDisplay'
import MusicNoteIcon from '@mui/icons-material/MusicNote'
import StarIcon from '@mui/icons-material/Star'
import ArticleIcon from '@mui/icons-material/Article'
import BuildIcon from '@mui/icons-material/Build'
import FolderIcon from '@mui/icons-material/Folder'
import SmartToyIcon from '@mui/icons-material/SmartToy'
import WorkIcon from '@mui/icons-material/Work'
import DesignServicesIcon from '@mui/icons-material/DesignServices'
import TranslateIcon from '@mui/icons-material/Translate'
import RecordVoiceOverIcon from '@mui/icons-material/RecordVoiceOver'
import { useRouter } from 'next/navigation'
import { sections, sectionTitle, sisterProjects } from '../../lib/navi'
import { useLang } from '../providers'

const iconsByTitle: Record<string, React.ReactNode> = {
  'DeepGeek 精选': <StarIcon />,
  'AI热门工具': <WhatshotIcon />,
  'AI对话聊天': <ChatIcon />,
  'AI搜索': <SearchIcon />,
  'AI文本工具': <EditNoteIcon />,
  'AI写作与办公': <EditNoteIcon />,
  'AI编程工具': <CodeIcon />,
  'AI开发与开源': <BuildIcon />,
  'AI绘画': <BrushIcon />,
  'AI视频': <SmartDisplayIcon />,
  'AI音乐': <MusicNoteIcon />,
  'AI新闻': <AnnouncementIcon />,
  '大模型API': <DeviceHubIcon />,
  'Agent工具': <PsychologyAltIcon />,
  'AI机器人': <SmartToyIcon />,
  'AI办公': <WorkIcon />,
  'AI设计': <DesignServicesIcon />,
  'AI翻译': <TranslateIcon />,
  'AI语音': <RecordVoiceOverIcon />,
}

const Navbar = () => {
  const router = useRouter()
  const { lang, t } = useLang()
  const [activeSection, setActiveSection] = useState<string | null>(null)

  // Scrollspy: highlight the section currently in view on the home page.
  useEffect(() => {
    const targets = sections
      .map((s) => document.getElementById(s.title))
      .filter((el): el is HTMLElement => el !== null)
    if (targets.length === 0) return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveSection(entry.target.id)
        }
      },
      { rootMargin: '-15% 0px -75% 0px' },
    )
    targets.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const handleClick = (text: string) => {
    if (window.location.pathname === '/') {
      document.getElementById(text)?.scrollIntoView({ behavior: 'smooth' })
    } else {
      router.push('/')
      setTimeout(() => {
        document.getElementById(text)?.scrollIntoView({ behavior: 'smooth' })
      }, 300)
    }
  }

  return (
    <div className="h-screen bg-white dark:bg-zinc-950 border-r border-slate-200/80 dark:border-zinc-800 flex flex-col items-center gap-4 mt-16 overflow-y-auto pb-24">
      <div className="mt-6 w-full px-4 h-full flex flex-col gap-8">
        <p className="text-xs font-semibold tracking-widest text-slate-400 dark:text-zinc-500 uppercase">
          {t.categories}
        </p>
        {/* menu: built from data.json so new sections show up automatically */}
        <div className="flex flex-col items-center justify-center w-full gap-1">
          {sections.map((section) => {
            const active = activeSection === section.title
            return (
              <div
                key={section.title}
                className={`flex w-full items-center gap-3 cursor-pointer rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  active
                    ? 'bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-300'
                    : 'text-slate-700 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-zinc-800 hover:text-indigo-600 dark:hover:text-indigo-300'
                }`}
                onClick={() => handleClick(section.title)}
              >
                <span className={`shrink-0 [&>svg]:size-5 ${active ? 'text-indigo-500 dark:text-indigo-400' : 'text-slate-400 dark:text-zinc-500'}`}>
                  {iconsByTitle[section.title] ?? <FolderIcon />}
                </span>
                <p className="tracking-wide select-none flex-1 leading-snug">{sectionTitle(section, lang)}</p>
                <span className={`rounded-full px-1.5 py-0.5 text-[11px] font-semibold leading-none ${active ? 'bg-indigo-100 dark:bg-indigo-900 text-indigo-600 dark:text-indigo-300' : 'bg-slate-100 dark:bg-zinc-800 text-slate-400 dark:text-zinc-500'}`}>
                  {section.cards.length}
                </span>
              </div>
            )
          })}
        </div>

        {/* Sister projects */}
        <div className="rounded-2xl border border-slate-200/80 dark:border-zinc-800 bg-slate-50/70 dark:bg-zinc-900/70 p-4">
          <p className="text-xs font-semibold tracking-widest text-slate-400 dark:text-zinc-500 uppercase mb-3">
            {t.deepgeekPicks}
          </p>
          <div className="flex flex-col gap-1">
            {sisterProjects.map((project) => (
              <a
                key={project.name}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 rounded-lg px-2 py-2 text-sm font-medium text-slate-700 dark:text-zinc-300 hover:bg-white dark:hover:bg-zinc-800 hover:text-indigo-600 dark:hover:text-indigo-300 transition-colors"
              >
                <ArticleIcon className="size-5 shrink-0 text-slate-400 dark:text-zinc-500" />
                <span>{project.name}</span>
                <span className="ml-auto text-xs text-slate-400">↗</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Navbar
