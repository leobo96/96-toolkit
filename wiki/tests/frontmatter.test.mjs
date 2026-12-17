import { test } from 'node:test'
import assert from 'node:assert/strict'
import { frontmatter } from '../scripts/lib/frontmatter.mjs'

const doc = (fmBody) => `---\n${fmBody}\n---\nbody text\n`

test('keys with underscores are parsed', () => {
  const { fm, body } = frontmatter(doc('name: x\nreports_to: manager-entry\ncan_spawn: false'))
  assert.equal(fm.reports_to, 'manager-entry')
  assert.equal(fm.can_spawn, 'false')
  assert.equal(body, 'body text\n')
})

test('an input name keeps its whole value, spaces included', () => {
  const { fm } = frontmatter(
    doc(
      [
        'capabilities:',
        '  inputs:',
        '    - name: <skill path | the rule>',
        '      type: string',
        '      required: false',
        '      description: Which skill or rule',
        '  outputs:',
        '  preconditions:',
      ].join('\n'),
    ),
  )
  assert.deepEqual(fm.capInputs, [
    { name: '<skill path | the rule>', type: 'string', required: false, description: 'Which skill or rule' },
  ])
})

test('an outputs block holding only the placeholder gives []', () => {
  const { fm } = frontmatter(
    doc(
      [
        'capabilities:',
        '  inputs:',
        '  outputs:',
        '    - name: result',
        '      type: string',
        '      description: Result of the skill execution',
        '  preconditions:',
      ].join('\n'),
    ),
  )
  assert.deepEqual(fm.capOutputs, [])
})

test('a real output is kept with its type', () => {
  const { fm } = frontmatter(
    doc(
      [
        'capabilities:',
        '  outputs:',
        '    - name: prototype_artifact',
        '      type: string',
        '      description: The published prototype',
        '    - name: result',
        '      type: string',
        '      description: Result of the skill execution',
        '  effects:',
      ].join('\n'),
    ),
  )
  assert.deepEqual(fm.capOutputs, [
    { name: 'prototype_artifact', type: 'string', required: true, description: 'The published prototype' },
  ])
})

test('an empty inputs: gives []', () => {
  const { fm } = frontmatter(doc('capabilities:\n  inputs:\n  outputs:\n  preconditions:'))
  assert.deepEqual(fm.capInputs, [])
  assert.deepEqual(fm.capOutputs, [])
})

test('a plain list under a top-level key still works', () => {
  const { fm } = frontmatter(doc('skills:\n  - a\n  - b'))
  assert.deepEqual(fm.skills, ['a', 'b'])
})

test('text with no frontmatter is the body', () => {
  assert.deepEqual(frontmatter('hello'), { fm: {}, body: 'hello' })
})
