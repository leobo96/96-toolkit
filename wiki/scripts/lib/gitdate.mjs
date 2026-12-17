// Last commit date (YYYY-MM-DD) of a path, or null when it cannot be known:
// unknown path, not a git repo, or a shallow clone (every date would be wrong).
import { execFileSync } from 'node:child_process'

const git = (repo, args) =>
  execFileSync('git', ['-C', repo, ...args], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim()

export function isShallow(repo) {
  try {
    return git(repo, ['rev-parse', '--is-shallow-repository']) === 'true'
  } catch {
    return true
  }
}

export function gitDate(repo, relPath) {
  try {
    if (isShallow(repo)) return null
    return git(repo, ['log', '-1', '--format=%cs', '--', relPath]) || null
  } catch {
    return null
  }
}
