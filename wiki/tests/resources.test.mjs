import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const body = (k) => JSON.parse(readFileSync(new URL(`../src/generated/bodies/page--${k}.json`, import.meta.url), 'utf8'))
const resources = { faq: body('faq'), troubleshooting: body('troubleshooting') }
const count = (html, re) => (html.match(re) || []).length

test('faq has six questions, one h2 each', () => {
  assert.equal(count(resources.faq.html, /<h2/g), 6)
})

test('troubleshooting has three entries with Symptom, Cause and Fix', () => {
  const html = resources.troubleshooting.html
  assert.equal(count(html, /<h2/g), 3)
  for (const label of ['Symptom.', 'Cause.', 'Fix.']) assert.equal(count(html, new RegExp(`<strong>${label.replace('.', '\\.')}</strong>`, 'g')), 3, label)
})

test('every troubleshooting entry names its source', () => {
  assert.equal(count(resources.troubleshooting.html, /Source: /g), 3)
})

test('both pages name the old marketplace, and no editor note reaches the page', () => {
  for (const k of ['faq', 'troubleshooting']) {
    assert.match(resources[k].html, /leo-agent-plugins/) // renames-skip
    assert.doesNotMatch(resources[k].html, /renames-skip|<!--|&lt;!--/)
  }
})

test('internal links keep their path for the router to rewrite', () => {
  assert.match(resources.faq.html, /<a data-internal href="\/concepts\/how-skills-work\/">/)
})
