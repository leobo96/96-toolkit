import { test } from 'node:test'
import assert from 'node:assert/strict'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { gitDate, isShallow } from '../scripts/lib/gitdate.mjs'

const repo = join(dirname(fileURLToPath(import.meta.url)), '..', '..')

test('a tracked file has an ISO date (null in a shallow clone)', () => {
  if (isShallow(repo)) return assert.equal(gitDate(repo, 'CLAUDE.md'), null)
  assert.match(gitDate(repo, 'CLAUDE.md'), /^\d{4}-\d{2}-\d{2}$/)
})

test('an unknown path is null', () => {
  assert.equal(gitDate(repo, 'no/such/file'), null)
})

test('a folder that is not a git repo is null', () => {
  assert.equal(gitDate('/', 'anything'), null)
})
