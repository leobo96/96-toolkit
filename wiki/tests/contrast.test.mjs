import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { contrast, parseOklch } from './helpers/color.mjs'

const theme = readFileSync(createRequire(import.meta.url).resolve('@leobo96/design-system/theme.css'), 'utf8')
const light = theme.match(/@theme static \{([\s\S]*?)\n\}/)[1]
const dark = theme.match(/\[data-theme="dark"\] \{([\s\S]*?)\n\}/)[1]

const token = (block, name, fallbackBlock) => {
  const re = new RegExp(`--color-${name}:\\s*(oklch\\([^)]*\\))`)
  const m = block.match(re) || (fallbackBlock && fallbackBlock.match(re))
  assert.ok(m, `--color-${name} not found`)
  return parseOklch(m[1])
}

// The wiki uses: text-primary and text-secondary for text on page and card;
// accent-text-small for links and the active sidebar item on the PAGE surface.
// On the light card surface links use text-primary, because accent-text-small is
// below 4.5:1 on Sabbia (reported to Leo, token not changed). The session panel
// uses the dark page surface inside the slab, where the accent passes.
const cases = [
  ['text-primary', 'surface-page'], ['text-primary', 'surface-card'],
  ['text-secondary', 'surface-page'], ['text-secondary', 'surface-card'],
  ['accent-text-small', 'surface-page'],
]

for (const [name, block] of [['light', light], ['dark', dark]]) {
  for (const [fg, bg] of cases) {
    test(`${name}: ${fg} on ${bg} is at least 4.5:1`, () => {
      const ratio = contrast(token(block, fg, light), token(block, bg, light))
      assert.ok(ratio >= 4.5, `${fg} on ${bg} (${name}) is ${ratio.toFixed(2)}:1`)
    })
  }
}

for (const [fg, bg] of [['text-primary', 'surface-dark'], ['text-secondary', 'surface-dark'], ['accent-text-small', 'surface-dark']]) {
  test(`dark scope: ${fg} on ${bg} is at least 4.5:1`, () => {
    const ratio = contrast(token(dark, fg, light), token(dark, bg, light))
    assert.ok(ratio >= 4.5, `${fg} on ${bg} is ${ratio.toFixed(2)}:1`)
  })
}

test('known gap, reported not changed: accent-text-small on the light card is below 4.5:1', () => {
  const ratio = contrast(token(light, 'accent-text-small'), token(light, 'surface-card'))
  assert.ok(ratio < 4.5, `if this now passes, links may use the accent on cards (${ratio.toFixed(2)}:1)`)
})
