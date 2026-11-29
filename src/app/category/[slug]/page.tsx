import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { sections, sectionSlug } from '../../../lib/navi'
import CardIcon from '../../components/CardIcon'

export function generateStaticParams() {
  return sections.map((section) => ({ slug: sectionSlug(section) }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const section = sections.find((s) => sectionSlug(s) === slug)
  if (!section) return { title: '分类未找到 | AI导航站' }
  const names = section.cards.map((c) => c.name)
  const title = `${section.title} | AI导航站`
  const description = `${section.title}：精选 ${section.cards.length} 个${section.title}相关 AI 工具，包括${names.slice(0, 5).join('、')}等，支持中英文切换与深色模式。`
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `https://next-navi.vercel.app/category/${slug}`,
      siteName: 'AI导航站 Next-Navi',
      locale: 'zh_CN',
      type: 'website',
    },
    alternates: { canonical: `/category/${slug}` },
  }
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const section = sections.find((s) => sectionSlug(s) === slug)
  if (!section) notFound()

  return (
    <div className="min-h-screen w-full bg-white text-slate-900 dark:bg-zinc-950 dark:text-zinc-100">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-indigo-50/90 via-white to-white dark:from-indigo-950/40 dark:via-zinc-950 dark:to-zinc-950">
        <div aria-hidden className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-indigo-300/30 dark:bg-indigo-500/20 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute -top-16 right-1/4 h-72 w-72 rounded-full bg-fuchsia-300/30 dark:bg-fuchsia-500/15 blur-3xl" />
        <div className="relative container px-4 py-14 sm:py-16 mx-auto">
          <Link
            href="/"
            className="animate-fade-up inline-flex items-center gap-1 text-sm font-medium text-slate-500 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-300 transition-colors"
          >
            ← 返回首页
          </Link>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <h1 className="animate-fade-up text-4xl md:text-5xl font-extrabold tracking-tight leading-tight bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-500 bg-clip-text text-transparent">
              {section.title}
            </h1>
            <span className="animate-fade-up-delayed rounded-full bg-indigo-50 dark:bg-indigo-950/60 px-3 py-1 text-sm font-semibold text-indigo-600 dark:text-indigo-300">
              {section.cards.length} 个工具
            </span>
          </div>
          <p className="animate-fade-up-delayed mt-4 text-base sm:text-lg text-slate-500 dark:text-zinc-400 max-w-2xl leading-relaxed">
            精选 {section.cards.length} 个{section.title}相关 AI 工具：{section.cards.map((c) => c.name).join('、')}
          </p>
        </div>
      </section>

      {/* Cards */}
      <section className="container max-w-6xl px-4 mx-auto pb-16 sm:pb-24">
        <div className="flex flex-row w-full flex-wrap -mx-3">
          {section.cards.map((card) => (
            <div className="relative h-32 w-full sm:w-1/2 lg:w-1/4 p-3" key={card.id}>
              <Link href={`/card/${card.id}`} className="group block h-full w-full">
                <div className="h-full w-full bg-white dark:bg-zinc-900 rounded-2xl flex flex-row flex-wrap items-center border border-slate-200/80 dark:border-zinc-800 shadow-sm transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-xl group-hover:shadow-indigo-500/10 group-hover:border-indigo-300 dark:group-hover:border-indigo-700">
                  <div className="w-2/5 flex items-center justify-center">
                    <div className="flex h-[72px] w-[72px] items-center justify-center rounded-xl bg-slate-50 dark:bg-zinc-800 ring-1 ring-slate-100 dark:ring-zinc-700/60 transition-transform duration-300 group-hover:scale-105">
                      <CardIcon card={card} />
                    </div>
                  </div>
                  <div className="flex flex-col w-3/5 p-2 pr-3">
                    <p className="text-sm lg:text-base font-bold line-clamp-1 transition-colors group-hover:text-indigo-600 dark:group-hover:text-indigo-300">
                      {card.name}
                    </p>
                    <p className="text-xs lg:text-sm line-clamp-2 text-slate-500 dark:text-zinc-400 mt-0.5">
                      {card.description}
                    </p>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
