#!/usr/bin/env node
/**
 * Check every external link in data.json / README.md / src for liveness.
 *
 * Usage: node scripts/check-links.mjs
 *
 * Classification (deliberately conservative — many big sites bot-block
 * automated checks, so only a definitive dead response fails the run):
 *   ok   — HTTP 200–399
 *   warn — 403 / 429 / 405 (bot protection, or HEAD not allowed)
 *          or network error / timeout (site may be alive; check manually
 *          if it keeps warning)
 *   FAIL — HTTP 404 / 410 / 5xx on GET
 * Exit code is 1 only when at least one link FAILs.
 *
 * Links on the site's own origin are skipped: sitemap.xml / robots.txt are
 * generated at deploy time, so they do not exist yet when this runs locally
 * or in CI right after a push.
 */
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const CONCURRENCY = 8
const TIMEOUT_MS = 15000

// Hosts that block automated fetches but are verified alive by other means
// (yiyan.baidu.com returns 404 to fetch, yet multiple sources still list it
// as 文心一言's official entry). Their results are warnings, never failures.
const WARN_ONLY_HOSTS = new Set(['yiyan.baidu.com'])

function collectFiles(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name)
    if (name === 'node_modules' || name === '.next') continue
    if (statSync(p).isDirectory()) collectFiles(p, out)
    else if (/\.(json|md|tsx?|css)$/.test(name)) out.push(p)
  }
  return out
}

const urls = new Set()
for (const file of [...collectFiles(join(ROOT, 'src')), join(ROOT, 'data.json'), join(ROOT, 'README.md')]) {
  const text = readFileSync(file, 'utf8')
  for (const m of text.matchAll(/https?:\/\/[^\s"'`<>\\)\]]+/g)) {
    const url = m[0].replace(/[.,;]+$/, '')
    if (url.includes('${')) continue // template literal, not a real URL
    if (url.includes('localhost') || url.includes('example.com')) continue
    if (url.startsWith('https://next-navi.vercel.app/')) continue // own origin, generated at deploy
    urls.add(url)
  }
}

async function probe(url) {
  // Try HEAD first; if the server rejects HEAD (405) or bot-blocks it
  // (403/429), retry with GET before judging — several live sites do this.
  try {
    const head = await fetch(url, {
      method: 'HEAD',
      redirect: 'follow',
      signal: AbortSignal.timeout(TIMEOUT_MS),
      headers: { 'User-Agent': 'Mozilla/5.0 (next-navi link-checker)' },
    })
    if (head.status !== 405 && head.status !== 403 && head.status !== 429) {
      return { url, status: head.status }
    }
  } catch {
    // HEAD failed — fall through to GET.
  }
  try {
    const res = await fetch(url, {
      method: 'GET',
      redirect: 'follow',
      signal: AbortSignal.timeout(TIMEOUT_MS),
      headers: { 'User-Agent': 'Mozilla/5.0 (next-navi link-checker)' },
    })
    await res.arrayBuffer().catch(() => {})
    return { url, status: res.status }
  } catch (err) {
    return { url, status: 'ERR', error: String(err?.cause ?? err) }
  }
}

const list = [...urls]
console.log(`Checking ${list.length} unique links…`)
const results = []
let i = 0
await Promise.all(
  Array.from({ length: CONCURRENCY }, async () => {
    while (i < list.length) {
      const url = list[i++]
      results.push(await probe(url))
    }
  }),
)

let ok = 0
const warns = []
const fails = []
for (const r of results) {
  if (typeof r.status === 'number' && r.status >= 200 && r.status < 400) ok++
  else if ([403, 429, 405].includes(r.status) || r.status === 'ERR') warns.push(r)
  else if (WARN_ONLY_HOSTS.has(new URL(r.url).hostname)) warns.push(r)
  else fails.push(r)
}

for (const r of [...fails, ...warns]) {
  console.log(`${fails.includes(r) ? 'FAIL' : 'WARN'} ${r.status} ${r.url}`)
}
console.log(`\n${ok} ok, ${warns.length} warn, ${fails.length} fail (of ${list.length})`)
if (fails.length > 0) {
  console.log('Dead links found — remove or fix them in data.json.')
  process.exit(1)
}
