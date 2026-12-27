import { test } from 'node:test'
import assert from 'node:assert/strict'
import { searchEntries } from '../src/modules/_shared/lib/search.js'

const entry = (name, path, text = '') => ({ name, title: name, path, text })

test('an exact name ranks first', () => {
  const hits = searchEntries([entry('use-case-run-umbrella-pr-ship', 'a', 'use case ship'), entry('use-case-ship', 'b')], 'use-case-ship')
  assert.equal(hits[0].name, 'use-case-ship')
})

test('one row per address: a command and its use case share one', () => {
  const hits = searchEntries([entry('use-case-ship', 'p/ship'), entry('ship', 'p/ship')], 'ship')
  assert.deepEqual(hits.map((h) => h.name), ['ship'])
})
