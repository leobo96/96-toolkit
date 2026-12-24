// Navigation models. Pure and dependency-free (Node tests and the browser share
// it). Hrefs are language-relative and carry no base path: `docs/plugins/qa/`.
const alpha = (a, b) => a.localeCompare(b)

// The parts of one plugin, shown under its row. Its concepts are not repeated
// here: the sidebar lists each concept once, in its own group.
export function pluginSections(plugin, skillByName, agentByName) {
  const s = plugin.sections
  const skillItem = (name) => ({ title: name, href: `docs/plugins/${plugin.name}/skills/${name}/`, mono: true })
  const sections = []
  if (s.startHere)
    sections.push({ id: 'get-started', title: 'Get started', items: [{ title: 'Get started', key: 'typeGetStarted', href: `docs/plugins/${plugin.name}/get-started/` }] })
  for (const [id, title] of [['guides', 'Guides'], ['reference', 'Reference']]) {
    const items = [...s[id]].sort(alpha).filter((n) => skillByName[n]).map(skillItem)
    if (items.length) sections.push({ id, title, items })
  }
  const agents = s.agents.filter((a) => agentByName[a])
  if (agents.length)
    sections.push({ id: 'agents', title: 'Agents', items: agents.map((a) => ({ title: a, href: `docs/agents/${a}/`, mono: true })) })
  return sections
}

// One sidebar for the whole docs section. `current` is the plugin of the page,
// if it has one: only that plugin is expanded.
export function buildDocsSidebar({ plugins, concepts, current, skillByName, agentByName }) {
  return {
    groups: [
      { id: 'get-started', title: 'Get started', items: [{ title: 'Start', key: 'navStart', href: 'docs/' }] },
      {
        id: 'plugins',
        title: 'Plugins',
        items: [
          { title: 'All plugins', key: 'allPlugins', href: 'docs/plugins/' },
          ...plugins.map((p) => ({
            title: p.displayName,
            href: `docs/plugins/${p.name}/`,
            ...(current && current.name === p.name ? { sections: pluginSections(p, skillByName, agentByName) } : {}),
          })),
        ],
      },
      {
        id: 'concepts',
        title: 'Concepts',
        items: [{ title: 'All concepts', key: 'allConcepts', href: 'docs/concepts/' }, ...concepts.map((c) => ({ title: c.title, href: `docs/concepts/${c.slug}/` }))],
      },
      { id: 'reference', title: 'Reference', items: [{ title: 'Skills', key: 'allSkills', href: 'docs/skills/' }, { title: 'Agents', key: 'allAgents', href: 'docs/agents/' }] },
      {
        id: 'resources',
        title: 'Resources',
        items: [
          { title: 'FAQ', key: 'faq', href: 'docs/resources/faq/' },
          { title: 'Troubleshooting', key: 'troubleshooting', href: 'docs/resources/troubleshooting/' },
          { title: 'Changelog', key: 'changelog', href: 'docs/resources/changelog/' },
        ],
      },
    ],
  }
}

// Reading order: a row, then whatever it has expanded under it.
const flatten = (items) => items.flatMap((x) => [x, ...(x.sections || []).flatMap((s) => flatten(s.items))])

export function prevNext(groups, href) {
  const flat = groups.flatMap((g) => flatten(g.items))
  const i = flat.findIndex((x) => x.href === href)
  if (i < 0) return { prev: null, next: null }
  return { prev: flat[i - 1] || null, next: flat[i + 1] || null }
}
