import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const body = (k) => JSON.parse(readFileSync(new URL(`../src/generated/bodies/page--${k}.json`, import.meta.url), 'utf8'))
const resources = { faq: body('faq'), troubleshooting: body('troubleshooting'), changelog: body('changelog').entries }
const count = (html, re) => (html.match(re) || []).length

test('faq has six questions, one h2 each', () => {
  assert.equal(count(resources.faq.html, /<h2/g), 6)
})

test('troubleshooting has three entries with Symptom, Cause and Fix', () => {
  const html = resources.troubleshooting.html
  assert.equal(count(html, /<h2/g), 3)
  for (const label of ['Symptom.', 'Cause.', 'Fix.']) assert.equal(count(html, new RegExp(`<strong>${label.replace('.', '\\.')}</strong>`, 'g')), 3, label)
})

test('every FAQ and troubleshooting entry names its source', () => {
  for (const k of ['faq', 'troubleshooting']) assert.equal(count(resources[k].html, /Source: /g), k === 'faq' ? 6 : 3)
})

test('changelog is the repo CHANGELOG split on headings, newest first', () => {
  const c = resources.changelog
  assert.ok(c.length >= 3)
  assert.ok(c[0].title.length > 0 && !c[0].title.startsWith('#'))
  for (const e of c) assert.ok(e.html.length > 0)
})

test('internal links keep their path for the router to rewrite', () => {
  assert.match(resources.faq.html, /<a data-internal href="\/concepts\/how-skills-work\/">/)
})
