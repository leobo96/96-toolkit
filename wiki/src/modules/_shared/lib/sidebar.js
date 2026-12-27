// Navigation model. Pure and dependency-free (Node tests and the browser share
// it). Hrefs are language-relative and carry no base path: `docs/plugins/qa/`.

// One sidebar for the whole docs section; no plugin ever expands.
export function buildDocsSidebar(plugins) {
  return {
    groups: [
      { id: 'get-started', title: 'Get started', items: [{ title: 'Start', key: 'navStart', href: 'docs/' }] },
      {
        id: 'plugins',
        title: 'Plugins',
        items: [
          { title: 'All plugins', key: 'allPlugins', href: 'docs/plugins/' },
          ...plugins.map((p) => ({ title: p.displayName, href: `docs/plugins/${p.name}/` })),
        ],
      },
      { id: 'concepts', title: 'Concepts', items: [{ title: 'All concepts', key: 'allConcepts', href: 'docs/concepts/' }] },
      {
        id: 'reference',
        title: 'Reference',
        items: [
          { title: 'Skills', key: 'allSkills', href: 'docs/skills/' },
          { title: 'Agents', key: 'allAgents', href: 'docs/agents/' },
          { title: 'Commands', key: 'allCommands', href: 'docs/commands/' },
        ],
      },
      {
        id: 'resources',
        title: 'Resources',
        items: [
          { title: 'FAQ', key: 'faq', href: 'docs/resources/faq/' },
          { title: 'Troubleshooting', key: 'troubleshooting', href: 'docs/resources/troubleshooting/' },
        ],
      },
    ],
  }
}
