import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { mdToHtml } from '../scripts/lib/markdown.mjs'

// Runs after scripts/generate.mjs: reads the HTML the pages render.
const bodies = fileURLToPath(new URL('../src/generated/bodies/', import.meta.url))

// An indented line under a list item belongs to that item. When the converter
// drops it out of the list, it shows up as a paragraph that starts with spaces.
test('a wrapped list item stays inside its item', () => {
  const broken = readdirSync(bodies).filter((f) => {
    const body = JSON.parse(readFileSync(join(bodies, f), 'utf8'))
    // Skill pages carry one string; agents, start and the changelog nest several.
    const parts = [body.html, body.en, body.it, ...(body.souls ?? body.entries ?? []).map((x) => x.html)]
    return parts.some((html) => typeof html === 'string' && /<\/(ul|ol)>\n<p>[ \t]+/.test(html))
  })
  assert.deepEqual(broken.slice(0, 5), [], `${broken.length} pages with a list split apart`)
})

test('a nested bullet after a blank line, an indented table and an indented fence', () => {
  assert.equal(mdToHtml('- a\n\n  - b'), '<ul><li>a<br>• b</li></ul>')
  assert.match(mdToHtml('- a\n  | x |\n  | - |\n  | 1 |'), /<\/ul>\n<div class="tablewrap">/)
  assert.match(mdToHtml('- a\n  ```\n  run\n  ```'), /<\/ul>\n<pre><code>run<\/code><\/pre>/)
})
