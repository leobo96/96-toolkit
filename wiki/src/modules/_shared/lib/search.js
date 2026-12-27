// Client-side search over the generated index (~170 entries: in-memory
// filter, no dependency). Shared by the header search, the Skills index and
// scripts/verify.mjs, so the verified behaviour is the shipped behaviour.
export function scoreEntry(entry, terms) {
  const name = entry.name.toLowerCase()
  const title = (entry.title || '').toLowerCase()
  const text = (entry.text || '').toLowerCase()
  const plugin = (entry.plugin || '').toLowerCase()
  let score = 0
  for (const term of terms) {
    if (name === term) score += 100
    else if (name.startsWith(term)) score += 60
    else if (name.includes(term)) score += 40
    else if (title.includes(term)) score += 30
    else if (plugin === term) score += 20
    else if (text.includes(term)) score += 10
    else return -1 // every term must hit somewhere
  }
  return score
}

export function searchEntries(entries, query, limit = 12) {
  const terms = query.toLowerCase().split(/[\s-]+/).filter(Boolean)
  // A hyphenated exact name should also match as one term.
  const raw = query.trim().toLowerCase()
  const termSets = raw.includes('-') ? [[raw], terms] : [terms]
  // One row per address: a command and its use case open the same page.
  const best = new Map()
  for (const set of termSets) {
    if (!set.length) continue
    for (const entry of entries) {
      let score = scoreEntry(entry, set)
      // The exact name beats any sum of partial hits.
      if (score >= 0 && entry.name.toLowerCase() === raw) score += 1000
      if (score >= 0 && score > (best.get(entry.path ?? entry)?.score ?? -1))
        best.set(entry.path ?? entry, { entry, score })
    }
  }
  return [...best.values()]
    .sort((a, b) => b.score - a.score || a.entry.name.localeCompare(b.entry.name))
    .slice(0, limit)
    .map((x) => x.entry)
}
