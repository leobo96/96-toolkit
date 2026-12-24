import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

// The old-URL redirect script is a template string in __root.tsx: run the string
// the browser would get, against a fake location and redirect map.
const src = readFileSync(new URL('../src/routes/__root.tsx', import.meta.url), 'utf8')
const literal = src.match(/const SHIM = (`[\s\S]*?`)/)[1]
const shim = new Function(`return ${literal}`)()

const redirect = async (pathname, hash) => {
  let target = null
  const location = { pathname, hash, replace: (url) => (target = url) }
  const map = {
    skills: { 'leo-old': 'skills/new/' },
    agents: {},
    plugins: { 'leo-qa': 'plugins/qa/' },
    pages: {},
  }
  const fetch = async () => ({ json: async () => map })
  new Function('location', 'fetch', shim)(location, fetch)
  await new Promise((done) => setTimeout(done, 0))
  return target
}

test('an old hash link to a skill lands on the new page', async () => {
  assert.equal(await redirect('/en/', '#/skills/leo-old.md'), '/en/skills/new/')
})

test('the language and the base path are kept', async () => {
  assert.equal(await redirect('/wiki/it/', '#/plugins/leo-qa'), '/wiki/it/plugins/qa/')
})

test('an ordinary anchor is left alone', async () => {
  assert.equal(await redirect('/en/', '#jobs'), null)
})
