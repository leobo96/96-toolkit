import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

// Runs after scripts/generate.mjs: applies the generated host rules to the old
// addresses, as a host with trailingSlash sees them.
const json = (p) => JSON.parse(readFileSync(new URL(p, import.meta.url), 'utf8'))
const { redirects } = json('../vercel.json')
const pages = new Set(json('../src/generated/pages.json').map((p) => p.replace(/\/?$/, '/')))

const matcher = (source) =>
  new RegExp('^' + source.replace('{/}?', '/?').replace(':path+', '(?<path>.+?)') + '$')

const follow = (url) => {
  for (const r of redirects) {
    const m = url.match(matcher(r.source))
    if (m) return r.destination.replace(':path+', m.groups?.path ?? '')
  }
  return null
}

test('old addresses with a trailing slash reach a built page', () => {
  const old = ['/en/start/', '/it/start/', '/en/plugins/', '/en/plugins/qa/', '/it/plugins/qa/skills/sign-off/',
    '/en/skills/', '/en/agents/', '/en/concepts/repo-vocabulary/', '/en/resources/faq/', '/skills/sign-off/']
  const bad = old.map((url) => [url, follow(url)]).filter(([, to]) => !to || !pages.has(to))
  assert.deepEqual(bad, [])
})

test('every rule that names a page names a built one', () => {
  const bad = redirects.filter((r) => !r.destination.includes(':') && !pages.has(r.destination))
  assert.deepEqual(bad.map((r) => r.destination).slice(0, 5), [])
})

test('every target of the old hash links is a built page', () => {
  const targets = Object.values(json('../public/redirects.json')).flatMap((map) => Object.values(map))
  const bad = [...new Set(targets)].filter((t) => ['en', 'it'].some((l) => !pages.has(`/${l}/${t}`)))
  assert.deepEqual(bad.slice(0, 5), [])
})
