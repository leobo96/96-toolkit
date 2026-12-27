import { test } from 'node:test'
import assert from 'node:assert/strict'
import { buildDocsSidebar } from '../src/modules/_shared/lib/sidebar.js'

const plugins = [{ name: 'delivery', displayName: 'Delivery' }, { name: 'guard', displayName: 'Guard' }]
const rows = (groups) => groups.flatMap((g) => g.items.map((i) => i.href))

test('the sidebar lists every plugin, never expanded, and only the concepts index', () => {
  const { groups } = buildDocsSidebar(plugins)
  assert.deepEqual(groups.map((g) => g.id), ['get-started', 'plugins', 'concepts', 'reference', 'resources'])
  assert.deepEqual(groups[1].items.map((i) => i.href), ['docs/plugins/', 'docs/plugins/delivery/', 'docs/plugins/guard/'])
  assert.ok(groups.every((g) => g.items.every((i) => !i.sections)))
  assert.deepEqual(groups[2].items.map((i) => i.href), ['docs/concepts/'])
})

test('the phone menu keeps every group and only the index rows', () => {
  assert.deepEqual(rows(buildDocsSidebar([]).groups), [
    'docs/', 'docs/plugins/', 'docs/concepts/', 'docs/skills/', 'docs/agents/', 'docs/commands/',
    'docs/resources/faq/', 'docs/resources/troubleshooting/',
  ])
})
