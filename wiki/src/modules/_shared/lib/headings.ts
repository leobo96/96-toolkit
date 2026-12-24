// h2 headings (with the ids the generator adds) of a rendered markdown string, for On this page.
export function headingsOf(html: string): Array<{ id: string; title: string }> {
  return [...html.matchAll(/<h2 id="([^"]+)">([\s\S]*?)<\/h2>/g)].map((m) => ({
    id: m[1],
    title: m[2].replace(/<[^>]*>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"'),
  }))
}

// Root-relative internal links from the generator get the language and base path.
export function localize(html: string, lang: string, base: string): string {
  return html.replace(/<a data-internal href="\/(start\/)?/g, `<a href="${base}/${lang}/docs/`)
}

export function slugify(text: string, taken: Set<string>): string {
  const root = text.toLowerCase().replace(/\W+/g, '-').replace(/^-|-$/g, '') || 'entry'
  let id = root
  for (let n = 2; taken.has(id); n++) id = `${root}-${n}`
  taken.add(id)
  return id
}
