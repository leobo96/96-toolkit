import { test } from 'node:test'
import assert from 'node:assert/strict'
import { buildDocsSidebar, pluginSections, prevNext } from '../src/modules/_shared/lib/sidebar.js'

const CORE = ['overview', 'get-started', 'guides', 'concepts', 'reference', 'agents']
const skillByName = {
  'use-case-bugfix': { name: 'use-case-bugfix', plugin: 'delivery' },
  'use-case-add-content': { name: 'use-case-add-content', plugin: 'delivery' },
  'principles-coding': { name: 'principles-coding', plugin: 'delivery' },
  'auth': { name: 'auth', plugin: 'delivery' },
}
const conceptBySlug = { 'how-skills-work': { slug: 'how-skills-work', title: 'How skills work' } }
const agentByName = { eng: { name: 'eng' } }
const full = {
  name: 'delivery',
  sections: {
    guides: ['use-case-bugfix', 'use-case-add-content'],
    reference: ['principles-coding', 'auth'],
    startHere: 'use-case-add-content',
    concepts: ['how-skills-work'],
    agents: ['eng'],
  },
}
const empty = { name: 'guard', sections: { guides: [], reference: [], startHere: null, concepts: [], agents: [] } }

const concepts = [conceptBySlug['how-skills-work']]
const plugins = [{ ...full, displayName: 'Delivery' }, { ...empty, displayName: 'Guard' }]
const sidebar = (current) => buildDocsSidebar({ plugins, concepts, current, skillByName, agentByName })

test('every docs page gets the same top-level groups', () => {
  const ids = ['get-started', 'plugins', 'concepts', 'reference', 'resources']
  assert.deepEqual(sidebar().groups.map((g) => g.id), ids)
  assert.deepEqual(sidebar(full).groups.map((g) => g.id), ids)
})

test('only the current plugin is expanded', () => {
  const rows = sidebar(full).groups[1].items
  assert.deepEqual(rows.map((r) => r.href), ['docs/plugins/', 'docs/plugins/delivery/', 'docs/plugins/guard/'])
  assert.deepEqual(rows.map((r) => Boolean(r.sections)), [false, true, false])
  assert.ok(sidebar().groups[1].items.every((r) => !r.sections))
})

test('plugin parts: core order, alphabetical skills, no empty part', () => {
  const sections = pluginSections(full, skillByName, agentByName)
  assert.deepEqual(sections.map((x) => x.id), ['get-started', 'guides', 'reference', 'agents'])
  assert.deepEqual(sections[1].items.map((i) => i.title), ['use-case-add-content', 'use-case-bugfix'])
  assert.equal(sections[1].items[0].href, 'docs/plugins/delivery/skills/use-case-add-content/')
  assert.deepEqual(pluginSections(empty, skillByName, agentByName), [])
})

test('no page is listed twice, so previous and next cannot loop', () => {
  const hrefs = []
  const walk = (items) => items.forEach((x) => { hrefs.push(x.href); (x.sections || []).forEach((s) => walk(s.items)) })
  sidebar(full).groups.forEach((g) => walk(g.items))
  assert.equal(new Set(hrefs).size, hrefs.length)
})

test('prevNext: ends are null and it walks into the expanded plugin', () => {
  const { groups } = sidebar(full)
  assert.equal(prevNext(groups, 'docs/').prev, null)
  assert.equal(prevNext(groups, 'docs/resources/changelog/').next, null)
  assert.equal(prevNext(groups, 'docs/plugins/delivery/').next.href, 'docs/plugins/delivery/get-started/')
  assert.equal(prevNext(groups, 'docs/agents/eng/').next.href, 'docs/plugins/guard/')
  assert.deepEqual(prevNext(groups, 'nowhere/'), { prev: null, next: null })
})
