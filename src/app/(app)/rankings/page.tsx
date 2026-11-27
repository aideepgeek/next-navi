import type { Metadata } from "next";
import RankingsClient from "./RankingsClient";

export const metadata: Metadata = {
  title: "排行榜 | AI导航站",
  description:
    "AI 工具热度排行榜：按月访问量与域名流量排序，ChatGPT、Gemini、DeepSeek 等 101 个 AI 工具的用户量与访问量数据，注明来源，每月更新。",
};

export default function RankingsPage() {
  return <RankingsClient />;
}
