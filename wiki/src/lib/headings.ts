// h2 headings (with the ids the generator adds) of a rendered markdown string, for On this page.
export function headingsOf(html: string): Array<{ id: string; title: string }> {
  return [...html.matchAll(/<h2 id="([^"]+)">([\s\S]*?)<\/h2>/g)].map((m) => ({
    id: m[1],
    title: m[2].replace(/<[^>]*>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"'),
  }))
}
