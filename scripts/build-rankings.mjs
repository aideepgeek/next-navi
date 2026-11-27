// Build src/data/rankings.json for the /rankings page.
//
// Data sources (all public, no API key needed):
//  1. Monthly visits (2026-11): Toolify.ai monthly leaderboard, cross-checked
//     with SimilarWeb (70% Toolify + 30% SimilarWeb), as compiled at
//     https://all-aitool.com/post/40217 (reference date 2026-11-26).
//     Only covers the popular tools; the rest fall back to Tranco rank.
//  2. Tranco global domain rank: free list from https://tranco-list.eu/
//     (download top-1m.csv.zip, unzip to top-1m.csv, pass --tranco <path>).
//     Used to order tools without a visits figure. Note: Tranco ranks the
//     domain, not the product, so tools on a shared giant domain
//     (google.com, microsoft.com, ...) inherit the parent domain's rank.
//  3. Official / third-party user figures (MAU/WAU/registered): hand-kept
//     in OFFICIAL below, each with metric + source + date. Update by hand
//     when a vendor reports a new number.
//
// Usage:
//   curl -L -o /tmp/tranco.zip https://tranco-list.eu/top-1m.csv.zip
//   unzip -o /tmp/tranco.zip -d /tmp
//   node scripts/build-rankings.mjs --tranco /tmp/top-1m.csv
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

// Monthly visits in millions, Nov 2026 (Toolify + SimilarWeb compilation).
// Keyed by card id from data.json; cards sharing a product share the value.
const VISITS = {
  "101": 5200, "202": 5200, "802": 5200, // ChatGPT
  "103": 1400, "704": 1400, // Gemini
  "102": 680, "201": 680, "302": 680, "702": 680, // DeepSeek
  "1602": 620, // Canva
  "205": 59, "301": 59, // 豆包
  "1401": 240, // Character.AI
  "203": 210, // Claude
  "901": 180, // Perplexity
  "1402": 160, // Grok
  "1701": 150, // DeepL
  "1403": 95, // Microsoft Copilot
  "1101": 72, // Suno
  "502": 55, // Midjourney
  "1304": 52, // Hugging Face
  "1007": 50, // 剪映 CapCut
  "902": 46, // Kimi
  "1202": 44, // Grammarly
  "1801": 39, // ElevenLabs
  "401": 36, // Cursor
  "504": 35, // Adobe Firefly
  "1201": 34, // Notion AI
  "1004": 32, // 可灵AI
  "1002": 31, // Runway
  "204": 29, "703": 29, // 通义千问
  "403": 27, // Bolt
  "1301": 26.5, // GitHub Copilot
  "804": 25, // Manus
  "1006": 24, // 海螺AI
  "503": 20, // Ideogram
  "1102": 18.5, // Udio
  "1005": 18, // Luma Dream Machine
  "1003": 17.5, // Pika
  "1001": 17, // Sora
  "507": 16.5, // Flux
  "1303": 16, // v0
  "402": 15.5, // Windsurf
  "711": 15, // Mistral AI
  "207": 14.5, // 文心一言
  "208": 14, // 智谱清言
  "1507": 8.5, // Otter.ai
  "1508": 8.2, // Fireflies.ai
  "1008": 8, // Descript
  "1802": 6.8, // Murf
  "505": 6.2, // Recraft
  "806": 3.5, // n8n
  "805": 3.4, // Dify
  "406": 3, // Codeium
  "904": 2.8, // You.com
};

// Official / third-party user figures, each with metric, source and date.
// Keyed by card id; only tools with a verifiable public figure are listed.
const OFFICIAL = {
  "101": { value: "12亿", metric: "周活跃用户", source: "OpenAI", date: "2026-09" },
  "202": { value: "12亿", metric: "周活跃用户", source: "OpenAI", date: "2026-09" },
  "103": { value: "10亿", metric: "月活跃用户", source: "Google", date: "2026-08" },
  "704": { value: "10亿", metric: "月活跃用户", source: "Google", date: "2026-08" },
  "205": { value: "约4.19亿", metric: "月活跃用户（中国区）", source: "QuestMobile", date: "2026-09" },
  "301": { value: "约4.19亿", metric: "月活跃用户（中国区）", source: "QuestMobile", date: "2026-09" },
  "204": { value: "约1.67亿", metric: "月活跃用户（中国区App）", source: "QuestMobile", date: "2026-05" },
  "703": { value: "约1.67亿", metric: "月活跃用户（中国区App）", source: "QuestMobile", date: "2026-05" },
  "1403": { value: "约1.5亿", metric: "月活跃用户", source: "第三方统计", date: "2026" },
  "102": { value: "约1.3亿", metric: "月活跃用户（中国区App）", source: "QuestMobile", date: "2026-09" },
  "201": { value: "约1.3亿", metric: "月活跃用户（中国区App）", source: "QuestMobile", date: "2026-09" },
  "302": { value: "约1.3亿", metric: "月活跃用户（中国区App）", source: "QuestMobile", date: "2026-09" },
  "702": { value: "约1.3亿", metric: "月活跃用户（中国区App）", source: "QuestMobile", date: "2026-09" },
  "1402": { value: "约1.17亿", metric: "月活跃用户", source: "SpaceX招股文件", date: "2026-03" },
  "203": { value: "约7500万", metric: "月活跃用户", source: "第三方估算", date: "2026年中" },
  "901": { value: "约4500万", metric: "月活跃用户", source: "第三方统计", date: "2025-2026" },
  "502": { value: "约2000万", metric: "注册用户", source: "DemandSage", date: "2026-01" },
};

function hostOf(link) {
  try {
    const h = new URL(link).hostname.replace(/^www\./, "");
    return h;
  } catch {
    return "";
  }
}
function regdom(h) {
  const p = h.split(".");
  return p.length >= 2 ? p.slice(-2).join(".") : h;
}

const args = process.argv.slice(2);
const trancoArg = args[args.indexOf("--tranco") + 1];
if (!trancoArg) {
  console.error("usage: node scripts/build-rankings.mjs --tranco /tmp/top-1m.csv");
  process.exit(1);
}
const tranco = new Map();
for (const line of fs.readFileSync(trancoArg, "utf8").split("\n")) {
  const [r, d] = line.trim().split(",");
  if (r && d) tranco.set(d, Number(r));
}

const data = JSON.parse(fs.readFileSync(path.join(ROOT, "data.json"), "utf8"));

// Group cards into products by host. Two cards share a host but are different
// products, so they keep their own row: Sora (openai.com/sora) and
// HuggingChat (huggingface.co/chat).
const KEY_OVERRIDE = { "1001": "openai.com/sora", "1405": "huggingface.co/chat" };
const products = new Map();
for (const sec of data) {
  for (const card of sec.cards) {
    const host = hostOf(card.link);
    const key = (KEY_OVERRIDE[card.id] ?? host) || card.id;
    if (!products.has(key)) {
      products.set(key, {
        key,
        cardId: card.id,
        name: card.name,
        link: card.link,
        category: sec.title,
        categoryEn: sec.title_en,
        host,
        tranco: tranco.get(host) ?? tranco.get(regdom(host)) ?? null,
        visits: null,
        official: null,
      });
    }
    const p = products.get(key);
    if (VISITS[card.id] != null) p.visits = VISITS[card.id];
    if (OFFICIAL[card.id]) p.official = OFFICIAL[card.id];
  }
}

const list = [...products.values()].sort((a, b) => {
  if ((b.visits ?? -1) !== (a.visits ?? -1)) return (b.visits ?? -1) - (a.visits ?? -1);
  if ((a.tranco ?? Infinity) !== (b.tranco ?? Infinity)) return (a.tranco ?? Infinity) - (b.tranco ?? Infinity);
  return a.name.localeCompare(b.name, "zh");
});
list.forEach((p, i) => (p.rank = i + 1));

const out = {
  generatedAt: new Date().toISOString().slice(0, 10),
  visitsMonth: "2026-11",
  visitsSource: "Toolify.ai 月访问量榜单，结合 SimilarWeb 校验（第三方整理）",
  trancoDate: "2026-11-27",
  products: list,
};
fs.mkdirSync(path.join(ROOT, "src/data"), { recursive: true });
fs.writeFileSync(path.join(ROOT, "src/data/rankings.json"), JSON.stringify(out, null, 2) + "\n");
const withVisits = list.filter((p) => p.visits != null).length;
const withTranco = list.filter((p) => p.tranco != null).length;
const withOfficial = list.filter((p) => p.official).length;
console.log(`products=${list.length} withVisits=${withVisits} withTranco=${withTranco} withOfficial=${withOfficial}`);
console.log("top 10:", list.slice(0, 10).map((p) => `${p.rank}.${p.name} ${p.visits ?? "-"}M tranco=${p.tranco}`).join(" | "));
console.log("no data:", list.filter((p) => p.visits == null && p.tranco == null).map((p) => p.name).join(", ") || "none");
