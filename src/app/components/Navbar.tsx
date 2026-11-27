'use client'

import React from 'react'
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
    <div className="h-screen bg-slate-200 dark:bg-zinc-900 flex flex-col items-center gap-4 mt-16 overflow-y-auto pb-24">
      <div className="mt-6 w-3/4 h-full flex flex-col gap-8">
        <p className="text-xs font-semibold tracking-widest text-slate-500 dark:text-zinc-400 uppercase">
          {t.categories}
        </p>
        {/* menu: built from data.json so new sections show up automatically */}
        <div className="flex flex-col items-center justify-center w-3/4 gap-5">
          {sections.map((section) => (
            <div
              key={section.title}
              className="flex w-full h-10 items-center gap-4 cursor-pointer text-slate-800 dark:text-zinc-200 hover:text-blue-600 dark:hover:text-blue-400"
              onClick={() => handleClick(section.title)}
            >
              {iconsByTitle[section.title] ?? <FolderIcon />}
              <p className="tracking-widest select-none text-sm">{sectionTitle(section, lang)}</p>
            </div>
          ))}
        </div>

        {/* Sister projects */}
        <div className="border-t border-slate-300 dark:border-zinc-700 pt-4">
          <p className="text-xs font-semibold tracking-widest text-slate-500 dark:text-zinc-400 uppercase mb-4">
            {t.deepgeekPicks}
          </p>
          <div className="flex flex-col gap-3">
            {sisterProjects.map((project) => (
              <a
                key={project.name}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-slate-800 dark:text-zinc-200 hover:text-blue-600 dark:hover:text-blue-400"
              >
                <ArticleIcon className="size-5 shrink-0" />
                <span>{project.name}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Navbar
