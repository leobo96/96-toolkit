// Tiny markdown to HTML (no dependencies); frontmatter lives in frontmatter.mjs.
const esc = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
function inline(s) {
  return esc(s)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<em>$2</em>')
    .replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noreferrer">$1</a>')
    // Root-relative links stay links; the page layer adds the language and base path.
    .replace(/\[([^\]]+)\]\((\/[^)\s]*)\)/g, '<a data-internal href="$2">$1</a>')
    .replace(/\[([^\]]+)\]\([^)\s]+\)/g, '$1')
}
export function mdToHtml(md, headingOffset = 1, idPrefix = '') {
  const seenIds = new Set()
  const slug = (text) => {
    const base = text.toLowerCase().replace(/<[^>]*>/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'section'
    let id = idPrefix + base
    for (let n = 2; seenIds.has(id); n++) id = `${idPrefix}${base}-${n}`
    seenIds.add(id)
    return id
  }
  // Comments are notes for editors and tools (renames-skip), never page text.
  const lines = md.replace(/\r/g, '').replace(/[ \t]*<!--[\s\S]*?-->/g, '').split('\n')
  const out = []
  let i = 0
  let firstHeadingSkipped = false
  while (i < lines.length) {
    const line = lines[i]
    const fence = line.match(/^(\s*)```/)
    if (fence) {
      const buf = []
      const indent = new RegExp(`^\\s{0,${fence[1].length}}`)
      i++
      while (i < lines.length && !/^\s*```/.test(lines[i])) buf.push(lines[i++].replace(indent, ''))
      i++
      out.push(`<pre><code>${esc(buf.join('\n'))}</code></pre>`)
      continue
    }
    const h = line.match(/^(#{1,4})\s+(.*)$/)
    if (h) {
      // The page title is rendered by the route; drop the body's first H1.
      if (h[1] === '#' && !firstHeadingSkipped) { firstHeadingSkipped = true; i++; continue }
      const level = Math.min(h[1].length + headingOffset, 4)
      out.push(`<h${level} id="${slug(h[2])}">${inline(h[2])}</h${level}>`)
      i++
      continue
    }
    if (/^\s*\|/.test(line) && /^\s*\|[\s:|-]+\|?\s*$/.test(lines[i + 1] || '')) {
      const cells = (r) => r.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim())
      const head = cells(line)
      i += 2
      const rows = []
      while (i < lines.length && /^\s*\|/.test(lines[i])) rows.push(cells(lines[i++]))
      out.push(
        '<div class="tablewrap"><table><thead><tr>' +
          head.map((c) => `<th>${inline(c)}</th>`).join('') +
          '</tr></thead><tbody>' +
          rows.map((r) => '<tr>' + r.map((c) => `<td>${inline(c)}</td>`).join('') + '</tr>').join('') +
          '</tbody></table></div>',
      )
      continue
    }
    const marker = /^\s*[-*]\s+/.test(line) ? /^\s*[-*]\s+/ : /^\s*\d+\.\s+/.test(line) ? /^\s*\d+\.\s+/ : null
    if (marker) {
      // Each item is a list of segments: a wrapped line extends the last one,
      // a nested item of the other kind starts a new line inside the same item.
      const items = []
      while (i < lines.length) {
        const next = lines[i]
        // A blank line then indented text is a further paragraph of the item.
        if (next.trim() === '' && /^\s+[^\s|`]/.test(lines[i + 1] || '')) { items.at(-1).push(lines[++i].trim().replace(/^([-*]|\d+\.)\s+/, '• ')); i++; continue }
        // An indented table is its own block.
        if (/^\s*\|/.test(next) && /^\s*\|[\s:|-]+\|?\s*$/.test(lines[i + 1] || '')) break
        if (marker.test(next)) items.push([next.replace(marker, '')])
        else if (!/^\s+\S/.test(next) || /^\s+```/.test(next)) break
        else if (/^\s+([-*]|\d+\.)\s/.test(next)) items.at(-1).push('• ' + next.replace(/^\s+([-*]|\d+\.)\s+/, ''))
        else items.at(-1).push(`${items.at(-1).pop()} ${next.trim()}`)
        i++
      }
      const li = items.map((x) => `<li>${x.map(inline).join('<br>')}</li>`).join('')
      out.push(line.trim().match(/^\d/) ? `<ol class="check">${li}</ol>` : `<ul>${li}</ul>`)
      continue
    }
    if (/^>\s?/.test(line)) {
      const buf = []
      while (i < lines.length && /^>\s?/.test(lines[i])) buf.push(lines[i++].replace(/^>\s?/, ''))
      out.push(`<blockquote>${inline(buf.join(' '))}</blockquote>`)
      continue
    }
    if (/^---+$/.test(line.trim()) || line.trim() === '') { i++; continue }
    const buf = [line]
    i++
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !/^(#{1,4}\s|```|\||\s*[-*]\s|\s*\d+\.\s|>\s?)/.test(lines[i])
    ) buf.push(lines[i++])
    out.push(`<p>${inline(buf.join(' '))}</p>`)
  }
  return out.join('\n')
}

