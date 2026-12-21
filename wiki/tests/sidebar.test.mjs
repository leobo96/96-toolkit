import { test } from 'node:test'
import assert from 'node:assert/strict'
import { buildPluginSidebar, buildToolkitSidebar, prevNext } from '../src/modules/_shared/lib/sidebar.js'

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

test('plugin sidebar groups follow the core order', () => {
  const ids = buildPluginSidebar(full, skillByName, conceptBySlug, agentByName).groups.map((g) => g.id)
  assert.deepEqual(ids, CORE)
})

test('guides and reference are alphabetical, agents and concepts link their pages', () => {
  const g = Object.fromEntries(buildPluginSidebar(full, skillByName, conceptBySlug, agentByName).groups.map((x) => [x.id, x.items]))
  assert.deepEqual(g.guides.map((i) => i.title), ['use-case-add-content', 'use-case-bugfix'])
  assert.deepEqual(g.reference.map((i) => i.title), ['auth', 'principles-coding'])
  assert.equal(g.agents[0].href, 'agents/eng/')
  assert.equal(g.concepts[0].href, 'concepts/how-skills-work/')
  assert.equal(g.overview[0].href, 'plugins/delivery/')
  assert.equal(g['get-started'][0].href, 'plugins/delivery/get-started/')
  assert.equal(g.guides[0].href, 'plugins/delivery/skills/use-case-add-content/')
  assert.equal(g.guides[0].mono, true)
})

test('a plugin with no skills shows only Overview', () => {
  const ids = buildPluginSidebar(empty, skillByName, conceptBySlug, agentByName).groups.map((g) => g.id)
  assert.deepEqual(ids, ['overview'])
})

test('Get started appears only with a start-here pick', () => {
  const noStart = { ...full, sections: { ...full.sections, startHere: null } }
  const ids = buildPluginSidebar(noStart, skillByName, conceptBySlug, agentByName).groups.map((g) => g.id)
  assert.ok(!ids.includes('get-started'))
})

test('toolkit sidebar order is Start, Plugins, Concepts, Reference, Resources', () => {
  const { groups } = buildToolkitSidebar([{ slug: 'how-skills-work', title: 'How skills work' }])
  const flat = groups.flatMap((g) => g.items.map((i) => i.href))
  assert.deepEqual(flat.filter((h) => ['start/', 'plugins/', 'concepts/', 'skills/', 'resources/faq/'].includes(h)), ['start/', 'plugins/', 'concepts/', 'skills/', 'resources/faq/'])
  assert.deepEqual(groups.map((g) => g.id), ['toolkit', 'concepts', 'reference', 'resources'])
})

test('prevNext: ends are null and it crosses group boundaries', () => {
  const { groups } = buildPluginSidebar(full, skillByName, conceptBySlug, agentByName)
  const flat = groups.flatMap((g) => g.items)
  assert.equal(prevNext(groups, flat[0].href).prev, null)
  assert.equal(prevNext(groups, flat.at(-1).href).next, null)
  const overview = prevNext(groups, 'plugins/delivery/')
  assert.equal(overview.next.href, 'plugins/delivery/get-started/')
  const lastGuide = prevNext(groups, 'plugins/delivery/skills/use-case-bugfix/')
  assert.equal(lastGuide.next.href, 'concepts/how-skills-work/')
  assert.deepEqual(prevNext(groups, 'nowhere/'), { prev: null, next: null })
})
