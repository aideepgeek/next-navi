import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import './globals.css';
import { Analytics } from '@vercel/analytics/react'
import Header from "./components/Header";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import Providers from "./providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://next-navi.vercel.app'),
  title: "AI导航站 | Next-Navi — Discover Great AI Tools",
  description: "AI导航站：精选 107 个 AI 对话、编程、绘画、视频、音乐、搜索与 Agent 工具，支持中英文切换与深色模式。AI Daily 与 ThemeHub 同属 DeepGeek 精选。",
  keywords: ["AI导航", "AI工具", "ChatGPT", "DeepSeek", "AI搜索", "AI绘画", "AI视频", "AI编程", "Next-Navi"],
  openGraph: {
    title: "AI导航站 | Next-Navi",
    description: "精选 107 个 AI 工具：对话、编程、绘画、视频、音乐、搜索、Agent，支持中英文切换与深色模式。",
    url: "https://next-navi.vercel.app/",
    siteName: "AI导航站 Next-Navi",
    locale: "zh_CN",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "AI导航站 — 发现优质 AI 工具",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI导航站 | Next-Navi",
    description: "精选 107 个 AI 工具，支持中英文切换与深色模式。",
    images: ["/opengraph-image"],
  },
  alternates: {
    canonical: "/",
  },
};

// Structured data: WebSite, so search engines understand the site.
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'AI导航站 Next-Navi',
  alternateName: 'Next-Navi',
  url: 'https://next-navi.vercel.app/',
  inLanguage: 'zh-CN',
  description: '精选 AI 工具的导航站：AI 对话、编程、绘画、视频、音乐、搜索与 Agent 工具。',
}

// Set the initial theme class before first paint to avoid a flash.
// Reads the saved choice, falls back to the system preference.
const themeInitScript = `(function(){try{var t=localStorage.getItem('next-navi-theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark')}}catch(e){}})();`

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <Providers>
          {/* header */}
          <Header />

          <div className="flex">
            <div className="w-72 h-screen flex-none fixed hidden md:block">
              <Navbar />
            </div>

            <div className="flex-1 md:ml-72 mt-16">
              {children}
            </div>

          </div>

          {/* footer */}
          <Footer />
          <Analytics />
        </Providers>
      </body>
    </html>
  );
}
