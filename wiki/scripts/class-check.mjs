import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
const dist = process.argv[2] || 'dist/client'
const css = readdirSync(join(dist, 'assets')).filter((f) => f.endsWith('.css')).map((f) => readFileSync(join(dist, 'assets', f), 'utf8')).join('\n')
const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? (f === 'generated' ? [] : walk(p)) : [p] })
const missing = new Map()
const esc = (c) => c.replace(/([^a-zA-Z0-9_-])/g, '\\$1')
for (const f of walk('src').filter((x) => x.endsWith('.tsx'))) {
  const text = readFileSync(f, 'utf8')
  for (const m of text.matchAll(/className=(?:"([^"]*)"|\{`([^`]*)`\})/g)) {
    const body = (m[1] ?? m[2]).replace(/\$\{[^}]*\}/g, ' ')
    for (const c of body.split(/\s+/).filter(Boolean)) {
      if (!css.includes('.' + esc(c))) (missing.get(c) || missing.set(c, new Set()).get(c)).add(f.split('/').pop())
    }
  }
}
for (const [c, fs] of missing) console.log(c, [...fs].join(','))
