// Tiny frontmatter reader (no dependencies). Top-level `key: value` pairs
// (keys may hold letters, dashes and underscores: reports_to, can_spawn), plain
// lists under a key, and the nested capabilities inputs/outputs as records.
const PLACEHOLDER_OUTPUT = { name: 'result', description: 'Result of the skill execution' }

function capItems(frontText, key) {
  const seg = frontText.match(new RegExp(`^  ${key}:[^\\n]*\\n((?:    .*\\n?)*)`, 'm'))
  if (!seg) return []
  const items = []
  let cur = null
  for (const line of seg[1].split('\n')) {
    const start = line.match(/^    - name:\s*(.*)$/)
    if (start) {
      cur = { name: unquote(start[1]), type: 'string', required: true, description: '' }
      items.push(cur)
      continue
    }
    const kv = line.match(/^      ([a-zA-Z_-]+):\s*(.*)$/)
    if (kv && cur) {
      if (kv[1] === 'required') cur.required = kv[2].trim() !== 'false'
      else if (kv[1] === 'type' || kv[1] === 'description') cur[kv[1]] = unquote(kv[2])
    }
  }
  return items
}

const unquote = (s) => s.trim().replace(/^['"]|['"]$/g, '')

export function frontmatter(text) {
  const m = text.match(/^---\n([\s\S]*?)\n---\n?/)
  if (!m) return { fm: {}, body: text }
  const fm = {}
  let listKey = null
  for (const line of m[1].split('\n')) {
    const kv = line.match(/^([a-zA-Z_-]+):\s*(.*)$/)
    if (kv) {
      listKey = kv[2] === '' ? kv[1] : null
      fm[kv[1]] = unquote(kv[2])
      if (listKey) fm[listKey] = []
      continue
    }
    const item = line.match(/^\s+-\s+(.*)$/)
    if (item && listKey && Array.isArray(fm[listKey])) {
      const named = item[1].match(/^name:\s*(.*)$/)
      fm[listKey].push(named ? named[1] : item[1])
    }
  }
  fm.capInputs = capItems(m[1], 'inputs')
  fm.capOutputs = capItems(m[1], 'outputs').filter(
    (o) => !(o.name === PLACEHOLDER_OUTPUT.name && o.description === PLACEHOLDER_OUTPUT.description),
  )
  return { fm, body: text.slice(m[0].length) }
}
