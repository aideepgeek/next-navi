import { Metadata } from "next";
import Link from "next/link";

const Brain = ({ className }: { className?: string }) => (
  <span className={className} aria-hidden="true">
    🧠
  </span>
);

const Globe = ({ className }: { className?: string }) => (
  <span className={className} aria-hidden="true">
    🌐
  </span>
);

const Download = ({ className }: { className?: string }) => (
  <span className={className} aria-hidden="true">
    ⬇️
  </span>
);

const Plus = ({ className }: { className?: string }) => (
  <span className={className} aria-hidden="true">
    ➕
  </span>
);

const Trophy = ({ className }: { className?: string }) => (
  <span className={className} aria-hidden="true">
    🏆
  </span>
);

const Search = ({ className }: { className?: string }) => (
  <span className={className} aria-hidden="true">
    🔍
  </span>
);

const ExternalLink = ({ className }: { className?: string }) => (
  <span className={className} aria-hidden="true">
    ↗️
  </span>
);

export const metadata: Metadata = {
  title: "关于 AI导航站",
  description: "AI导航站是一个帮助用户发现、分享和收藏优质AI工具与资源的平台。",
};

export default function AboutPage() {
  const features = [
    {
      icon: <Globe className="h-6 w-6" />,
      title: "发现AI工具",
      description: "精选优质AI工具和资源，帮助你找到最适合的AI解决方案",
    },
    {
      icon: <Plus className="h-6 w-6" />,
      title: "分享收藏",
      description: "发现好用的AI工具？一键分享给大家，收藏喜欢的工具",
    },
    {
      icon: <Trophy className="h-6 w-6" />,
      title: "实时排行",
      description: "实时更新的AI工具排行榜，发现最受欢迎的AI产品",
    },
    {
      icon: <Search className="h-6 w-6" />,
      title: "智能搜索",
      description: "强大的搜索功能，快速找到你需要的AI工具",
    },
  ];

  const steps = [
    {
      icon: <Download className="h-5 w-5" />,
      title: "参与共建",
      description: "在 GitHub 上查看源码、提 issue 或提交新的 AI 工具",
      action: (
        <Link
          href="https://github.com/aideepgeek/next-navi"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 hover:opacity-90 transition-opacity"
        >
          <Download className="h-4 w-4 transition-transform group-hover:scale-110" />
          GitHub 仓库
        </Link>
      ),
    },
    {
      icon: <Plus className="h-5 w-5" />,
      title: "提交工具",
      description: "发现好用的AI工具？点击提交按钮或使用助手快速分享",
      action: (
        <Link
          href="/submit"
          className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-zinc-700 px-4 py-2.5 text-sm font-medium text-slate-600 dark:text-zinc-300 hover:border-indigo-300 dark:hover:border-indigo-700 hover:text-indigo-600 dark:hover:text-indigo-300 transition-colors"
        >
          <Plus className="h-4 w-4 transition-transform group-hover:scale-110" />
          提交网站
        </Link>
      ),
    },
    {
      icon: <Search className="h-5 w-5" />,
      title: "发现使用",
      description: "通过搜索、分类、排行榜发现并使用优质AI工具",
      action: (
        <Link
          href="/"
          className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-zinc-700 px-4 py-2.5 text-sm font-medium text-slate-600 dark:text-zinc-300 hover:border-indigo-300 dark:hover:border-indigo-700 hover:text-indigo-600 dark:hover:text-indigo-300 transition-colors"
        >
          <Search className="h-4 w-4 transition-transform group-hover:scale-110" />
          开始探索
        </Link>
      ),
    },
  ];

  return (
    <div className="min-h-screen w-full bg-white text-slate-900 dark:bg-zinc-950 dark:text-zinc-100">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-indigo-50/90 via-white to-white dark:from-indigo-950/40 dark:via-zinc-950 dark:to-zinc-950">
        <div aria-hidden className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-indigo-300/30 dark:bg-indigo-500/20 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute -top-16 right-1/4 h-72 w-72 rounded-full bg-fuchsia-300/30 dark:bg-fuchsia-500/15 blur-3xl" />
        <div className="relative container px-4 py-16 sm:py-24 mx-auto text-center">
          <div className="animate-fade-up flex justify-center">
            <span className="flex h-16 w-16 sm:h-[72px] sm:w-[72px] items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 via-violet-500 to-fuchsia-500 text-3xl sm:text-4xl shadow-lg shadow-indigo-500/30">
              <Brain className="h-9 w-9 sm:h-10 sm:w-10" />
            </span>
          </div>
          <div className="mt-8 space-y-4">
            <h1 className="animate-fade-up text-4xl md:text-5xl font-extrabold tracking-tight leading-tight bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-500 bg-clip-text text-transparent px-4">
              发现优质 AI 工具的最佳平台
            </h1>
            <p className="animate-fade-up-delayed text-base sm:text-lg md:text-xl text-slate-500 dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed px-4">
              AI导航致力于帮助用户发现、分享和收藏优质的AI工具与资源，让你的AI之旅更轻松。
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container max-w-6xl px-4 py-12 sm:py-16 mx-auto">
        <div className="flex items-center gap-3 mb-6">
          <h2 className="text-2xl font-extrabold tracking-tight">核心功能</h2>
          <span className="h-px flex-1 bg-slate-200 dark:bg-zinc-800" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group rounded-2xl border border-slate-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 sm:p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-500/10 hover:border-indigo-300 dark:hover:border-indigo-700"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-2xl ring-1 ring-indigo-100 dark:ring-indigo-900/60 transition-transform duration-300 group-hover:scale-105">
                {feature.icon}
              </div>
              <h3 className="mt-4 text-base sm:text-lg font-bold transition-colors group-hover:text-indigo-600 dark:group-hover:text-indigo-300">
                {feature.title}
              </h3>
              <p className="mt-1.5 text-sm text-slate-500 dark:text-zinc-400 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Steps Section */}
      <section className="container max-w-6xl px-4 py-12 sm:py-16 mx-auto">
        <div className="flex items-center gap-3 mb-6">
          <h2 className="text-2xl font-extrabold tracking-tight">如何参与</h2>
          <span className="h-px flex-1 bg-slate-200 dark:bg-zinc-800" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
          {steps.map((step, index) => (
            <div
              key={index}
              className="group rounded-2xl border border-slate-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 sm:p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-500/10 hover:border-indigo-300 dark:hover:border-indigo-700"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-xl ring-1 ring-indigo-100 dark:ring-indigo-900/60 transition-transform duration-300 group-hover:scale-105">
                  {step.icon}
                </div>
                <div className="min-w-0">
                  <h3 className="text-base sm:text-lg font-bold transition-colors group-hover:text-indigo-600 dark:group-hover:text-indigo-300">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-500 dark:text-zinc-400 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
              <div className="mt-5 flex">{step.action}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section className="container max-w-6xl px-4 pb-16 sm:pb-24 mx-auto">
        <div className="rounded-3xl border border-slate-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm px-6 py-10 sm:p-12 text-center">
          <h2 className="text-2xl font-extrabold tracking-tight">加入我们</h2>
          <p className="mt-4 text-base text-slate-500 dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            我们欢迎各种形式的贡献，无论是提交新的AI工具、改进网站功能，还是提供建议和反馈。
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            <a
              href="https://aideepgeek.github.io/ai-daily/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 dark:border-zinc-800 px-4 py-2 text-sm font-medium text-slate-600 dark:text-zinc-300 hover:border-indigo-300 dark:hover:border-indigo-700 hover:text-indigo-600 dark:hover:text-indigo-300 transition-colors group"
            >
              <span>AI Daily ｜ 每天精选 AI 动态</span>
              <ExternalLink className="h-4 w-4 transition-transform group-hover:translate-x-0.5 duration-300" />
            </a>
            <a
              href="https://theme-hub-six.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 dark:border-zinc-800 px-4 py-2 text-sm font-medium text-slate-600 dark:text-zinc-300 hover:border-indigo-300 dark:hover:border-indigo-700 hover:text-indigo-600 dark:hover:text-indigo-300 transition-colors group"
            >
              <span>ThemeHub ｜ 免费建站主题</span>
              <ExternalLink className="h-4 w-4 transition-transform group-hover:translate-x-0.5 duration-300" />
            </a>
            <a
              href="https://github.com/aideepgeek/next-navi"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 dark:border-zinc-800 px-4 py-2 text-sm font-medium text-slate-600 dark:text-zinc-300 hover:border-indigo-300 dark:hover:border-indigo-700 hover:text-indigo-600 dark:hover:text-indigo-300 transition-colors group"
            >
              <span>访问 GitHub 仓库</span>
              <ExternalLink className="h-4 w-4 transition-transform group-hover:translate-x-0.5 duration-300" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
