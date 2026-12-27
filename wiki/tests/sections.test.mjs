import { test } from 'node:test'
import assert from 'node:assert/strict'
import { iconId, kindOf, sectionOf, startHereFor, typeOf } from '../src/modules/_shared/lib/sections.js'

test('use-case skills are guides, the rest reference', () => {
  assert.equal(sectionOf('use-case-bugfix'), 'guides')
  assert.equal(sectionOf('typography-rules'), 'reference')
})

test('start here: the pick wins over the first guide', () => {
  assert.equal(startHereFor('qa', ['use-case-a', 'sign-off'], { qa: 'sign-off' }), 'sign-off')
})

test('start here: the pick, else the first guide alphabetically, else null', () => {
  assert.equal(startHereFor('delivery', ['use-case-bugfix', 'use-case-add-content'], {}), 'use-case-add-content')
  assert.equal(startHereFor('qa', ['sign-off'], { qa: 'sign-off' }), 'sign-off')
  assert.equal(startHereFor('guard', [], {}), null)
})

test('a pick that is not a skill of the plugin is an error', () => {
  assert.throws(() => startHereFor('qa', ['sign-off'], { qa: 'nope' }), /startHere pick nope is not a skill of qa/)
})

test('section maps to a page type', () => {
  assert.equal(typeOf('guides'), 'how-to')
  assert.equal(typeOf('reference'), 'reference')
})

test('kind of a skill comes from its name', () => {
  assert.deepEqual(['use-case-ship', 'ui-copy-rules', 'tracker-port', 'routing-doing'].map(kindOf), ['use-case', 'rule', 'port', 'skill'])
})

test('icon ids are safe in a URL fragment', () => {
  assert.equal(iconId('logo:stripe.svg'), 'logo-stripe-svg')
})
