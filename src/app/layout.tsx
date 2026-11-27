import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import './globals.css';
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
  title: "AI导航站 | Next-Navi — Discover Great AI Tools",
  description: "AI导航站：精选 AI 对话、编程、绘画、视频、音乐、搜索与 Agent 工具，支持中英文切换与深色模式。AI Daily 与 ThemeHub 同属 DeepGeek 精选。",
};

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
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <Providers>
          {/* header */}
          <Header />

          <div className="flex">
            <div className="w-64 h-screen flex-none fixed hidden md:block">
              <Navbar />
            </div>

            <div className="flex-1 md:ml-64 mt-16">
              {children}
            </div>

          </div>

          {/* footer */}
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
