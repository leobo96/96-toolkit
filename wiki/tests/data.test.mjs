import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const data = JSON.parse(readFileSync(new URL('../src/generated/data.json', import.meta.url), 'utf8'))

test('every agent reports to someone', () => {
  for (const a of data.agents) assert.ok(a.reportsTo, `${a.name} has no reportsTo`)
})

test('manager-entry can spawn', () => {
  assert.equal(data.agents.find((a) => a.name === 'manager-entry').canSpawn, true)
})

test('no skill input is a one-word fragment of a placeholder', () => {
  for (const s of data.skills)
    for (const i of s.inputs) {
      assert.ok(i.name !== 'in', `${s.name}: input "in"`)
      assert.ok(!/^<skill\S*$/.test(i.name), `${s.name}: input ${i.name}`)
    }
})

test('skill inputs and outputs are arrays of records', () => {
  for (const s of data.skills) for (const i of [...s.inputs, ...s.outputs]) assert.equal(typeof i.name, 'string')
})
