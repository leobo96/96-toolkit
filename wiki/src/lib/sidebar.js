// Navigation models. Pure and dependency-free (Node tests and the browser share
// it). Hrefs are language-relative and carry no base path: `plugins/qa/`.
const alpha = (a, b) => a.localeCompare(b)

export function buildPluginSidebar(plugin, skillByName, conceptBySlug, agentByName) {
  const s = plugin.sections
  const skillItem = (name) => ({ title: name, href: `plugins/${plugin.name}/skills/${name}/`, mono: true })
  const groups = [{ id: 'overview', title: 'Overview', items: [{ title: 'Overview', href: `plugins/${plugin.name}/` }] }]
  if (s.startHere)
    groups.push({ id: 'get-started', title: 'Get started', items: [{ title: 'Get started', href: `plugins/${plugin.name}/get-started/` }] })
  if (s.guides.length)
    groups.push({ id: 'guides', title: 'Guides', items: [...s.guides].sort(alpha).filter((n) => skillByName[n]).map(skillItem) })
  const concepts = s.concepts.filter((c) => conceptBySlug[c])
  if (concepts.length)
    groups.push({ id: 'concepts', title: 'Concepts', items: concepts.map((c) => ({ title: conceptBySlug[c].title, href: `concepts/${c}/` })) })
  if (s.reference.length)
    groups.push({ id: 'reference', title: 'Reference', items: [...s.reference].sort(alpha).filter((n) => skillByName[n]).map(skillItem) })
  const agents = s.agents.filter((a) => agentByName[a])
  if (agents.length)
    groups.push({ id: 'agents', title: 'Agents', items: agents.map((a) => ({ title: a, href: `agents/${a}/`, mono: true })) })
  return { groups }
}

export function buildToolkitSidebar(concepts) {
  return {
    groups: [
      { id: 'toolkit', title: 'Toolkit', items: [{ title: 'Start', href: 'start/' }, { title: 'Plugins', href: 'plugins/' }] },
      {
        id: 'concepts',
        title: 'Concepts',
        items: [{ title: 'All concepts', href: 'concepts/' }, ...concepts.map((c) => ({ title: c.title, href: `concepts/${c.slug}/` }))],
      },
      { id: 'reference', title: 'Reference', items: [{ title: 'Skills', href: 'skills/' }, { title: 'Agents', href: 'agents/' }] },
      {
        id: 'resources',
        title: 'Resources',
        items: [
          { title: 'FAQ', href: 'resources/faq/' },
          { title: 'Troubleshooting', href: 'resources/troubleshooting/' },
          { title: 'Changelog', href: 'resources/changelog/' },
        ],
      },
    ],
  }
}

export function prevNext(groups, href) {
  const flat = groups.flatMap((g) => g.items)
  const i = flat.findIndex((x) => x.href === href)
  if (i < 0) return { prev: null, next: null }
  return { prev: flat[i - 1] || null, next: flat[i + 1] || null }
}
