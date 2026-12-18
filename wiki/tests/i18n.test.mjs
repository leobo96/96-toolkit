import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

// i18n.ts is TypeScript; read the two object literals instead of importing it.
const src = readFileSync(new URL('../src/modules/_shared/lib/i18n.ts', import.meta.url), 'utf8')
const keysOf = (start, end) => {
  const body = src.slice(src.indexOf(start), src.indexOf(end))
  return [...body.matchAll(/^\s{2}([a-zA-Z0-9]+):/gm)].map((m) => m[1])
}
const en = keysOf('const en = {', 'const it: typeof en')
const it = keysOf('const it: typeof en', 'export const dictionaries')

test('en and it have identical key sets', () => {
  assert.deepEqual([...new Set(en)].sort(), [...new Set(it)].sort())
})

test('there are no duplicate keys inside a dictionary', () => {
  assert.equal(new Set(en).size, en.length, 'duplicate en keys')
  assert.equal(new Set(it).size, it.length, 'duplicate it keys')
})

test('dictionaries are exported', () => {
  assert.match(src, /export const dictionaries = \{ en, it \}/)
})
