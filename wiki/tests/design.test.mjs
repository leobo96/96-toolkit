import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { createRequire } from 'node:module'
import { join } from 'node:path'

const root = new URL('..', import.meta.url).pathname
const css = readFileSync(join(root, 'src/styles.css'), 'utf8')

const walk = (dir) =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f)
    return statSync(p).isDirectory() ? walk(p) : [p]
  })

test('the shared theme resolves', () => {
  assert.ok(createRequire(import.meta.url).resolve('@leobo96/design-system/theme.css'))
})

test('styles.css imports the theme and declares only wiki sizes', () => {
  assert.match(css, /@import "@leobo96\/design-system\/theme\.css"/)
  const decls = [...css.matchAll(/^\s*(--[a-zA-Z0-9-]+)\s*:/gm)].map((m) => m[1])
  const offenders = decls.filter((d) => !d.startsWith('--size-'))
  assert.deepEqual(offenders, [], `wiki styles may declare only --size-* tokens, found ${offenders.join(', ')}`)
  for (const name of ['--size-sidebar-width', '--size-toc-width', '--size-header-height']) assert.ok(decls.includes(name), name)
})

test('the wiki ships no fonts of its own', () => {
  assert.equal(existsSync(join(root, 'public/fonts')), false)
})

test('no colour or px literal in src outside styles.css', () => {
  const bad = []
  for (const f of walk(join(root, 'src'))) {
    if (f.endsWith('styles.css') || f.includes('/generated/') || f.endsWith('routeTree.gen.ts') || !/\.(tsx?|jsx?|css)$/.test(f)) continue
    // theme-color meta tags are browser chrome and need a literal colour.
    const text = readFileSync(f, 'utf8').split('\n').filter((l) => !l.includes('theme-color')).join('\n')
    if (/rgba?\(|#[0-9a-fA-F]{6}\b|\b\d+px\b/.test(text)) bad.push(f.replace(root, ''))
  }
  assert.deepEqual(bad, [])
})

test('palette announces the active result to screen readers', () => {
  const src = readFileSync(join(root, 'src/modules/_shared/ui/layout/Palette.tsx'), 'utf8')
  assert.match(src, /aria-activedescendant/)
  assert.match(src, /id=\{`palette-opt-\$\{i\}`\}\s+role="option"/)
})

test('phones get the primary nav and the theme control in a second header row', () => {
  const src = readFileSync(join(root, 'src/modules/_shared/ui/layout/Header.tsx'), 'utf8')
  assert.match(src, /phone:hidden/)
  assert.equal((src.match(/<ThemeToggle/g) || []).length, 2)
  assert.equal((src.match(/<NavLinks/g) || []).length, 2)
})
