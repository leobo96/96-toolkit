// Generation step: every wiki datum is DERIVED at build time from the repo
// registry, never hand-copied. Sources:
//   ../.claude-plugin/marketplace.json  plugins, displayName
//   ../index.json                       skills, agents, aliases, module kinds
//   ../plugins/**/SKILL.md, agents/*.md frontmatter + body (brief/report)
//   ../docs/wiki/en/concepts/skills-by-intent.md   intent phrases for search
//   ../scripts/renames.tsv              old leo-* names -> redirect shim map
//   ../plugins/admin/commands/*         the commands a person types
//   content/                            curated judgement ONLY (concepts,
//                                       start, icons, one-line plugin notes)
// Outputs (gitignored except vercel.json):
//   src/generated/data.json     core data imported by routes
//   src/generated/bodies/*.json skill/agent bodies, lazy-loaded per page
//   src/generated/pages.json    explicit prerender page list (no base prefix)
//   public/search-index.json    client-side search index (lazy fetch)
//   public/redirects.json       hash-redirect shim map (lazy fetch)
//   public/icons.svg            one sprite for every skill, agent and plugin icon
//   vercel.json                 documented Vercel option, redirects generated
//
// Public-skill rule (fixed here, on the data): a skill is public iff its
// name is not a soul (`*-agent-soul`, `*-soul`, `*-template`: composition
// layers, shown on the agent page). The release plugin holds the owner's
// release skills and workflows; their commands live in admin. Arithmetic at
// generation time is printed and asserted in scripts/verify.mjs:
//   index rows - souls = public, all names unique.
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { frontmatter } from './lib/frontmatter.mjs'
import { iconId } from '../src/modules/_shared/lib/sections.js'
import { mdToHtml } from './lib/markdown.mjs'
import { gitDate, isShallow } from './lib/gitdate.mjs'
import { kindOf, sectionOf, startHereFor, typeOf } from '../src/modules/_shared/lib/sections.js'

const here = dirname(fileURLToPath(import.meta.url))
const wiki = join(here, '..')
const repo = join(wiki, '..')
const read = (p) => readFileSync(p, 'utf8')
const readJson = (p) => JSON.parse(read(p))

if (isShallow(repo))
  console.warn('generate: shallow or non-git checkout, "last updated" dates are not tracked (null)')

const marketplace = readJson(join(repo, '.claude-plugin/marketplace.json'))
const index = readJson(join(repo, 'index.json'))
const moduleKind = Object.fromEntries(index.modules.map((m) => [m.name, m.kind]))

// ---------- skills: public rule ----------
// Command rows share names with their skills and are not public skills.
const allSkills = index.skills.filter((s) => s.path.includes('/skills/'))
const isSoul = (s) => /(-agent-soul|-soul|-template)$/.test(s.name)
const soulSkills = allSkills.filter(isSoul)
const publicSkills = allSkills.filter((s) => !isSoul(s))
const workflows = readdirSync(join(repo, 'plugins')).flatMap((plugin) => {
  const dir = join(repo, 'plugins', plugin, 'workflows')
  return existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith('.yml')).map((file) => ({ plugin, file })) : []
})
const publicNames = new Set([...publicSkills.map((s) => s.name), ...workflows.map((w) => w.file.replace(/\.yml$/, ''))])
if (publicNames.size !== publicSkills.length + workflows.length)
  throw new Error('public skill names are not unique; flat alias would be ambiguous')

// intent phrases from skills-by-intent (index, not prose: IA §4)
const intents = new Map()
const intentFile = join(repo, 'docs/wiki/en/concepts/skills-by-intent.md')
if (existsSync(intentFile)) {
  for (const line of read(intentFile).split('\n')) {
    const row = line.match(/^\|\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|/)
    if (!row || /^-+$/.test(row[1].trim()) || row[1].includes('I want')) continue
    for (const name of row[2].matchAll(/`([a-z0-9-]+)`/g)) {
      if (!publicNames.has(name[1])) continue
      if (!intents.has(name[1])) intents.set(name[1], [])
      intents.get(name[1]).push(row[1].trim())
    }
  }
}
// registry aliases are intent names too
for (const a of index.aliases) {
  if (!publicNames.has(a.target)) continue
  if (!intents.has(a.target)) intents.set(a.target, [])
  intents.get(a.target).push(a.alias)
}

const bodiesDir = join(wiki, 'src/generated/bodies')
rmSync(join(wiki, 'src/generated'), { recursive: true, force: true })
mkdirSync(bodiesDir, { recursive: true })

// Some sources declare an argument-hint that an older tool split on commas into
// several fake inputs ("Who", "and"). When every input's description is a
// fragment of the hint, the hint itself is the one input.
function realInputs(fm) {
  const hint = fm['argument-hint']
  const items = fm.capInputs
  if (hint && items.length > 1 && items.every((i) => i.description && hint.includes(i.description)))
    return [{ name: hint, type: 'string', required: false, description: '' }]
  return items
}

/** Descriptions render as plain text: drop the markdown code ticks once, here. */
const plain = (text) => text.replace(/`/g, '')

function skillRecord(s) {
  const { fm } = frontmatter(read(join(repo, s.path)))
  return {
    name: s.name,
    plugin: s.plugin,
    description: plain(s.description),
    invocable: fm['user-invocable'] === 'true' ? 'user' : 'agent',
    argumentHint: fm['argument-hint'] || null,
    inputs: realInputs(fm),
    outputs: fm.capOutputs,
    source: s.path.replace(/\/SKILL\.md$/, ''),
    updated: gitDate(repo, s.path),
    edit: s.path,
    intents: intents.get(s.name) || [],
  }
}
// Use cases are workflow files, not skills: each gets the same kind of page.
const workflowRecord = ({ plugin, file }) => {
  const name = file.replace(/\.yml$/, '')
  const path = `plugins/${plugin}/workflows/${file}`
  const text = read(join(repo, path))
  const unquote = (v) => (v.startsWith('"') ? JSON.parse(v) : v)
  const description = unquote(text.match(/^description: (.*)$/m)?.[1] ?? name)
  const steps = (text.split(/^steps:$/m)[1] ?? '').split(/^(?=  - id: )/m).slice(1).map((block) => {
    const id = block.match(/- id: ([\w-]+)/)[1]
    const what = block.match(/^    description: (.*)$/m)?.[1]
    const uses = block.match(/^    (?:skill|workflow): ([\w-]+)/m)?.[1]
    return `1. **${id.replace(/[-_]/g, ' ')}**${what ? `: ${unquote(what)}` : ''}${uses ? ` (\`${uses}\`)` : ''}`
  })
  return {
    name,
    plugin,
    description: plain(description),
    invocable: existsSync(join(repo, 'plugins/admin/commands', name.replace('use-case-', ''))) ? 'user' : 'agent',
    argumentHint: null,
    inputs: [],
    outputs: [],
    source: path,
    updated: gitDate(repo, path),
    edit: path,
    intents: intents.get(name) || [],
    _bodyHtml: mdToHtml(`${steps.join('\n')}\n`, 1, `${name}--`),
  }
}
const skills = [...publicSkills.map(skillRecord), ...workflows.map(workflowRecord)].sort((a, b) =>
  a.name.localeCompare(b.name),
)
for (const s of skills.filter((s) => s._bodyHtml))
  writeFileSync(join(bodiesDir, `skill--${s.plugin}--${s.name}.json`), JSON.stringify({ html: s._bodyHtml }))
const skillByName = Object.fromEntries(skills.map((s) => [s.name, s]))

// ---------- agents + souls ----------
const soulByName = Object.fromEntries(soulSkills.map((s) => [s.name, s]))
function soulsForAgent(agentName) {
  return [`${agentName}-agent-soul`, `${agentName}-soul`, `${agentName}-template`].filter((n) => soulByName[n])
}
const agents = index.agents
  .map((a) => {
    const { fm } = frontmatter(read(join(repo, a.path)))
    const preloaded = Array.isArray(fm.skills) ? fm.skills : []
    const souls = soulsForAgent(a.name).map((n) => {
      const rec = skillRecord(soulByName[n])
      return { name: n, description: rec.description, source: rec.source }
    })
    return {
      name: a.name,
      plugin: a.plugin,
      description: plain(a.description),
      reportsTo: fm.reports_to || null,
      canSpawn: fm.can_spawn === 'true',
      preloaded: preloaded.map((n) => ({
        name: n,
        plugin: skillByName[n]?.plugin || null,
      })),
      souls,
      source: a.path,
      updated: gitDate(repo, a.path),
      edit: a.path,
    }
  })
  .sort((a, b) => a.name.localeCompare(b.name))
const agentNames = new Set(agents.map((a) => a.name))
for (const a of agents) {
  const candidates = [
    a.name.replace(/-builder$/, '-reviewer'),
    a.name.replace(/-reviewer$/, '-builder'),
    // eng <-> eng-reviewer: the base name is the builder side.
    a.name.replace(/-reviewer$/, ''),
    `${a.name}-reviewer`,
  ]
  a.pair = candidates.find((c) => c !== a.name && agentNames.has(c)) || null
}
const claimedSouls = new Set(agents.flatMap((a) => a.souls.map((s) => s.name)))
if (claimedSouls.size !== soulSkills.length)
  throw new Error(`soul mapping incomplete: ${claimedSouls.size}/${soulSkills.length}`)

// ---------- plugins ----------
const notes = readJson(join(wiki, 'content/en/plugin-notes.json'))
const guardHooksDir = join(repo, 'plugins/guard/hooks')
const guardHooks = existsSync(guardHooksDir)
  ? readdirSync(guardHooksDir, { recursive: true })
      .filter((f) => String(f).endsWith('.sh') && String(f) !== 'lib.sh') // lib.sh is shared code, not a hook
      .map((f) => String(f).split('/').pop().replace(/\.sh$/, ''))
      .sort()
  : []
const oxDir = join(repo, 'plugins/guard/oxlint-plugins')
const oxCount = existsSync(oxDir)
  ? readdirSync(oxDir).filter((f) => f.endsWith('.mjs') && f !== 'index.mjs').length
  : 0

const releaseSkillsDir = join(repo, 'plugins/release/skills')
const ownerPieces = existsSync(releaseSkillsDir) ? readdirSync(releaseSkillsDir).length : 0
const plugins = marketplace.plugins
  .map((p) => {
    const own = skills.filter((s) => s.plugin === p.name)
    return {
      name: p.name,
      displayName: p.displayName,
      description: plain(p.description),
      // Claude Code manifests carry no version (the commit SHA is the version);
      // the root plugin.json is the Hermes manifest and keeps one.
      version: JSON.parse(readFileSync(join(repo, 'plugins', p.name, 'plugin.json'), 'utf8')).version,
      kind: moduleKind[p.name] || 'library',
      ownerOnly: p.name === 'release',
      skillCount: own.length,
      skills: own.map((s) => s.name),
      note: notes[p.name]?.why || null,
      source: `plugins/${p.name}`,
      icon: p.icon,
      ...(p.name === 'guard' ? { hooks: guardHooks, oxCount } : {}),
      ...(p.name === 'release' ? { ownerPieceCount: ownerPieces } : {}),
      agentCount: agents.filter((a) => a.plugin === p.name).length,
    }
  })
  .sort((a, b) => a.name.localeCompare(b.name))
plugins.forEach((p, i) => (p.n = String(i + 1).padStart(2, '0')))


// ---------- sections, purpose groups, jobs (curated in content/en/sections.json) ----------
const curated = readJson(join(wiki, 'content/en/sections.json'))
const groupOf = {}
for (const g of curated.groups)
  for (const pn of g.plugins) {
    if (!plugins.some((p) => p.name === pn)) throw new Error(`group ${g.id} names unknown plugin ${pn}`)
    if (groupOf[pn]) throw new Error(`plugin ${pn} is in two purpose groups`)
    groupOf[pn] = g.id
  }
const conceptsByPlugin = {}
for (const [slug, pn] of Object.entries(curated.conceptPlugin)) (conceptsByPlugin[pn] ||= []).push(slug)
for (const p of plugins) {
  if (!groupOf[p.name]) throw new Error(`plugin ${p.name} is in no purpose group`)
  p.group = groupOf[p.name]
  const own = p.skills
  p.sections = {
    guides: own.filter((n) => sectionOf(n) === 'guides'),
    reference: own.filter((n) => sectionOf(n) === 'reference'),
    startHere: startHereFor(p.name, own, curated.startHere),
    concepts: conceptsByPlugin[p.name] || [],
    agents: agents.filter((a) => a.plugin === p.name).map((a) => a.name),
  }
}
for (const s of skills) {
  s.section = sectionOf(s.name)
  s.type = typeOf(s.section)
  s.startHere = plugins.find((p) => p.name === s.plugin).sections.startHere === s.name
  s.kind = kindOf(s.name)
}

// ---------- commands: every one opens a use case ----------
const commandsDir = join(repo, 'plugins/admin/commands')
const commands = readdirSync(commandsDir)
  .filter((name) => existsSync(join(commandsDir, name, 'SKILL.md')))
  .sort()
  .map((name) => {
    const useCase = skillByName[`use-case-${name}`]
    if (!useCase) throw new Error(`command ${name} opens no use case (use-case-${name})`)
    useCase.command = name
    return { name, plugin: useCase.plugin, useCase: useCase.name }
  })

// ---------- curated concepts + start ----------
const conceptDefs = [
  { slug: 'policy-and-mechanism', title: 'Policy and mechanism', file: 'policy-and-mechanism.md' },
  { slug: 'repo-vocabulary', title: 'Repo vocabulary', file: 'repo-vocabulary.md' },
  { slug: 'how-skills-work', title: 'How skills work', file: 'how-skills-work.md' },
  { slug: 'visual-designing', title: 'Visual design', file: 'visual-designing.md' },
  { slug: 'visual-direction-agent', title: 'Visual direction agent', file: 'visual-direction-agent.md' },
  { slug: 'design-flow-agent', title: 'Design-flow agent', file: 'design-flow-agent.md' },
  { slug: 'component-library-agent', title: 'Component-library agent', file: 'component-library-agent.md' },
  { slug: 'presentation-rules', title: 'Show, do not tell', file: 'presentation-rules.md' },
]
const concepts = conceptDefs.map((c, i) => {
  const md = read(join(wiki, 'content/en/concepts', c.file))
  const lede = md.split('\n').find((l) => l.trim() && !l.startsWith('#')) || ''
  const source = `wiki/content/en/concepts/${c.file}`
  return { ...c, source, updated: gitDate(repo, source), edit: source, plugin: curated.conceptPlugin[c.slug] || null, n: String(i + 1).padStart(2, '0'), lede: lede.replace(/`/g, '').trim(), html: mdToHtml(md, 0) }
})
const startEn = mdToHtml(read(join(wiki, 'content/en/start.md')), 0)
const startIt = mdToHtml(read(join(wiki, 'content/it/start.md')), 0)

// ---------- resources: FAQ, troubleshooting (curated) ----------
const resource = (name) => {
  const edit = `wiki/content/en/${name}.md`
  return { html: mdToHtml(read(join(repo, edit)), 0), edit, updated: gitDate(repo, edit) }
}
const resources = { faq: resource('faq'), troubleshooting: resource('troubleshooting') }

// ---------- icons: one per skill, agent, plugin, concept and job ----------
const icons = readJson(join(wiki, 'content/icons.json'))
const iconless = [
  ...[['skills', skills.map((s) => s.name)], ['agents', agents.map((a) => a.name)], ['plugins', plugins.map((p) => p.name)],
    ['concepts', concepts.map((c) => c.slug)], ['jobs', curated.jobs.map((j) => j[0])]]
    .flatMap(([kind, names]) => names.filter((n) => !icons[kind][n]).map((n) => `${kind}: ${n}`)),
  // a command shows the icon of the use case it opens
  ...commands.filter((c) => !icons.skills[c.useCase]).map((c) => `commands: ${c.name}`),
]
if (iconless.length) throw new Error(`no icon in content/icons.json for ${iconless.join(', ')}`)
const phosphor = join(wiki, 'node_modules/@phosphor-icons/core/assets/duotone')
const MIME = { svg: 'image/svg+xml', png: 'image/png' }
function symbol(ref) {
  const id = iconId(ref)
  if (ref.startsWith('logo:')) {
    const file = ref.slice(5)
    const data = readFileSync(join(wiki, 'content/logos', file)).toString('base64')
    return `<symbol id="${id}" viewBox="0 0 24 24"><image x="1" y="1" width="22" height="22" style="filter:grayscale(1);opacity:.7" href="data:${MIME[file.split('.').pop()]};base64,${data}"/></symbol>`
  }
  const inner = read(join(phosphor, `${ref}-duotone.svg`)).replace(/^<svg[^>]*>|<\/svg>\s*$/g, '')
  return `<symbol id="${id}" viewBox="0 0 256 256">${inner}</symbol>`
}
const refs = [...new Set(Object.values(icons).flatMap((map) => Object.values(map)))].sort()
mkdirSync(join(wiki, 'public'), { recursive: true })
writeFileSync(join(wiki, 'public/icons.svg'), `<svg xmlns="http://www.w3.org/2000/svg">${refs.map(symbol).join('')}</svg>\n`)

const versions = [...new Set(plugins.map((p) => p.version))]
// Identity entries in `renames` are not old ids: the page is the plugin itself.
const renamed = Object.fromEntries(
  Object.entries(marketplace.renames || {}).filter(([oldName, newName]) => oldName !== newName),
)
const data = {
  marketplace: marketplace.name,
  // Derived, never hardcoded in a route: the shared plugin version, or
  // 'varies' once plugins stop moving together.
  version: versions.length === 1 ? versions[0] : 'varies',
  owner: marketplace.owner?.name || 'Leonardo Bonaventura',
  counts: {
    plugins: plugins.length,
    publicSkills: skills.length,
    ownerSkills: skills.filter((s) => plugins.find((p) => p.name === s.plugin).ownerOnly).length,
    ...Object.fromEntries(['use-case', 'skill', 'rule', 'port'].map((k) => [k, skills.filter((s) => s.kind === k).length])),
    commands: commands.length,
    agents: agents.length,
    concepts: concepts.length,
    indexSkills: allSkills.length,
    soulSkills: soulSkills.length,
  },
  groups: curated.groups,
  agentLines: curated.agentLines,
  jobs: curated.jobs,
  plugins,
  skills: skills.map(({ _bodyHtml, ...rest }) => rest),
  agents,
  commands,
  concepts,
  icons,
  oldPluginRenames: renamed,
  // Page bodies live in lazy chunks (bodies/page--*.json), not in the shared bundle.
  resources: {
    faq: { edit: resources.faq.edit, updated: resources.faq.updated },
    troubleshooting: { edit: resources.troubleshooting.edit, updated: resources.troubleshooting.updated },
  },
}
writeFileSync(join(wiki, 'src/generated/data.json'), JSON.stringify(data))
writeFileSync(join(bodiesDir, 'page--faq.json'), JSON.stringify({ html: resources.faq.html }))
writeFileSync(join(bodiesDir, 'page--troubleshooting.json'), JSON.stringify({ html: resources.troubleshooting.html }))
writeFileSync(join(bodiesDir, 'page--start.json'), JSON.stringify({ en: startEn, it: startIt }))

// ---------- search index ----------
const searchIndex = [
  ...plugins.map((p) => ({
    type: 'plugin', name: p.name, title: p.displayName, plugin: p.name,
    text: `${p.displayName} ${p.description} ${p.note || ''}`,
    path: `plugins/${p.name}/`,
  })),
  ...skills.map((s) => ({
    type: 'skill', kind: s.kind, name: s.name, title: s.name, plugin: s.plugin,
    text: `${s.description} ${s.intents.join(' ')}`,
    path: `plugins/${s.plugin}/skills/${s.name}/`,
  })),
  ...commands.map((c) => ({
    type: 'command', name: c.name, title: c.name, plugin: c.plugin,
    text: `/admin:${c.name} ${skillByName[c.useCase].description}`,
    path: `plugins/${c.plugin}/skills/${c.useCase}/`,
  })),
  ...agents.map((a) => ({
    type: 'agent', name: a.name, title: a.name, plugin: a.plugin,
    text: a.description, path: `agents/${a.name}/`,
  })),
  ...concepts.map((c) => ({
    type: 'concept', name: c.slug, title: c.title, plugin: null,
    text: c.lede, path: `concepts/${c.slug}/`,
  })),
]
// Every page but the landing page lives under docs/; the start page is docs/ itself.
const docsPath = (target) => (!target ? target : target === 'start/' ? 'docs/' : `docs/${target}`)
for (const entry of searchIndex) entry.path = docsPath(entry.path)
writeFileSync(join(wiki, 'public/search-index.json'), JSON.stringify(searchIndex))

// ---------- redirect shim map (old hash URLs) ----------
// Old public URLs are hash-based (/en/#/skills/leo-....md): no host sees the
// fragment, so /en/ and /it/ run a client shim over this generated map.
const renames = read(join(repo, 'scripts/renames.tsv'))
  .split('\n')
  .filter((l) => l && !l.startsWith('#'))
  .map((l) => l.split('\t'))
  .filter((r) => r.length >= 3)
const skillTarget = (name) => {
  if (skillByName[name]) return `plugins/${skillByName[name].plugin}/skills/${name}/`
  const soulOwner = agents.find((a) => a.souls.some((s) => s.name === name))
  if (soulOwner) return `agents/${soulOwner.name}/`
  return 'skills/'
}
const shim = { skills: {}, agents: {}, plugins: {}, pages: {} }
// Skills renamed to fit dev-ex:skills-naming-rules: their old addresses keep working.
const movedSkills = {
  'tokens-designing': 'design-system-authoring', // renames-skip
  'components-designing': 'design-system-authoring', // renames-skip
  'contracts-designing': 'design-system-authoring', // renames-skip
  'templates-designing': 'design-system-authoring', // renames-skip
  'design-system-rules': 'design-system-authoring', // renames-skip
  'decision-map-deciding': 'design-system-authoring', // renames-skip
  'agents-md-designing': 'design-system-authoring', // renames-skip
  'harness-designing': 'design-system-authoring', // renames-skip
  'checks-components-designing': 'design-system-authoring', // renames-skip
  'triage-designing': 'design-system-authoring', // renames-skip
  'add-rule': 'use-case-add-rule', // renames-skip
  'curate-wiki': 'use-case-curate-wiki', // renames-skip
  'extract-components': 'use-case-extract-components', // renames-skip
  'init-product': 'use-case-init-product', // renames-skip
  'plan-my-cycle': 'use-case-plan-my-cycle', // renames-skip
  'backport': 'use-case-backport', // renames-skip
  'hotfix': 'use-case-hotfix', // renames-skip
  'promote': 'use-case-promote', // renames-skip
  'retarget-branch': 'use-case-retarget-branch', // renames-skip
  'ship': 'use-case-ship', // renames-skip
  'triage-dependabot': 'use-case-triage-dependabot', // renames-skip
  'triage-inbox': 'use-case-triage-inbox', // renames-skip
  'triage-pr-comments': 'use-case-triage-pr-comments', // renames-skip
  'triage-sentry-nonprod': 'use-case-triage-sentry-nonprod', // renames-skip
  'triage-sentry-prod': 'use-case-triage-sentry-prod', // renames-skip
  'create-web-page': 'use-case-create-web-page', // renames-skip
  'init-design': 'use-case-init-design', // renames-skip
  'refresh-web-page': 'use-case-refresh-web-page', // renames-skip
  'reviewing': 'prd-reviewing', // renames-skip
  'docs-governance': 'docs-rules', // renames-skip
  'wiki-guidelines': 'wiki-rules', // renames-skip
  'write-team-messages': 'team-message-writing', // renames-skip
  'add-catalog-cache': 'cache-adding', // renames-skip
  'assign-issue': 'issue-assigning', // renames-skip
  'checks-preflight': 'use-case-checks-preflight', // renames-skip
  'e2e-score-to-max': 'use-case-e2e-score-to-max', // renames-skip
  'ddd-cqrs-backend': 'ddd-cqrs-rules', // renames-skip
  'frontend-api-layer': 'frontend-api-rules', // renames-skip
  'serverless-backend': 'serverless-rules', // renames-skip
  'spec-canvas': 'canvas-spec-writing', // renames-skip
  'designing-visual': 'visual-designing', // renames-skip
  'designing-diagrams': 'diagram-designing', // renames-skip
  'reviewing-critique-visual': 'visual-critiquing', // renames-skip
  'reviewing-critique-ui': 'ui-critiquing', // renames-skip
  'designing-prototype': 'prototype-designing', // renames-skip
  'planning-prototype': 'prototype-planning', // renames-skip
  'designing-journey-flow': 'journey-flow-designing', // renames-skip
  'auditing-current-ux': 'current-ux-auditing', // renames-skip
  'auditing-test-suite': 'test-suite-auditing', // renames-skip
  'walking-journey': 'journey-walking', // renames-skip
  'gathering-feature-evidence': 'feature-evidence-gathering', // renames-skip
  'generating-plg': 'plg-generating', // renames-skip
  'asking-questions': 'question-asking', // renames-skip
  'auth': 'auth-rules', // renames-skip
  'email': 'email-rules', // renames-skip
  'handoff': 'handoff-giving', // renames-skip
  'sign-off': 'sign-off-giving', // renames-skip
  'ui-done': 'ui-done-rules', // renames-skip
  'ui-design': 'ui-design-rules', // renames-skip
  'decision-artifact': 'decision-artifact-creating', // renames-skip
  'create-slides-artifact': 'slide-artifact-creating', // renames-skip
  'refresh-site-ui': 'use-case-refresh-site-ui', // renames-skip
}
const removedSkills = { 'teaching': 'dev-ex', 'next-optimizing': 'session', 'decisions-consolidating': 'session', 'context-engineering': 'session', 'ui-template-building': 'ui-design', 'template-building-ui': 'ui-design', 'frontend-engineering': 'engineering', 'accessibility-engineering': 'qa', 'browser-devtools-testing': 'qa', 'browser-testing-with-devtools': 'qa', 'code-simplifying': 'dev-ex', 'source-driven-developing': 'dev-ex', 'constraint-driven-developing': 'dev-ex', 'code-review-receiving': 'dev-ex', 'code-simplification': 'dev-ex', 'constraint-driven-development': 'dev-ex', 'receiving-code-review': 'dev-ex', 'source-driven-development': 'dev-ex', 'ui-design-builder-template': 'ui-design', 'session-consolidation-decisions': 'session' } // renames-skip
const movedFromPlugin = { 'refresh-site-ui': 'product-research' } // renames-skip
for (const [oldName, newName] of Object.entries(movedSkills)) shim.skills[oldName] = skillTarget(newName)
for (const [name, plugin] of Object.entries(removedSkills)) shim.skills[name] = `plugins/${plugin}/`
for (const [kind, oldName, newName] of renames) {
  if (kind === 'skill' || kind === 'command') shim.skills[oldName] = skillTarget(movedSkills[newName] ?? newName)
  else if (kind === 'agent') shim.agents[oldName] = agentNames.has(newName) ? `agents/${newName}/` : 'agents/'
  else if (kind === 'plugin' && plugins.some((p) => p.name === newName))
    shim.plugins[oldName] = `plugins/${newName}/`
}
// Current names also resolve through the shim (old wiki linked them too).
for (const s of skills) shim.skills[s.name] = `plugins/${s.plugin}/skills/${s.name}/`
for (const s of soulSkills) shim.skills[s.name] = skillTarget(s.name)
for (const a of agents) shim.agents[a.name] = `agents/${a.name}/`
for (const p of plugins) shim.plugins[p.name] = `plugins/${p.name}/`
// IA §4 merges: domains/ and infrastructure/ are gone as sections.
Object.assign(shim.pages, {
  'domains/quality-and-security': 'plugins/qa/',
  'domains/product-team': 'plugins/product/',
  'domains/tech-lead-and-routing': 'plugins/management/',
  'domains/platform-and-release': 'plugins/platform/',
  'domains/devex': 'plugins/dev-ex/',
  'domains/docs-and-shared-skills': 'plugins/documentation/',
  'domains/product-ops': '',
  'infrastructure/setup-and-prerequisites': 'start/',
  'infrastructure/guard-hooks': 'plugins/guard/',
  'infrastructure/lint-and-enforcement': 'concepts/policy-and-mechanism/',
  'infrastructure/tests-evals-and-releasing': 'start/',
  'concepts/skills-by-intent': 'skills/',
  'concepts/skills': 'concepts/how-skills-work/',
  'concepts/org-model': 'concepts/',
  'concepts/how-the-repo-evolved': '',
  'concepts/policy-and-mechanism': 'concepts/policy-and-mechanism/',
  'concepts/repo-vocabulary': 'concepts/repo-vocabulary/',
  'concepts/visual-designing': 'concepts/visual-designing/',
  'concepts/designing-visual': 'concepts/visual-designing/', // renames-skip
  README: '',
})
for (const map of Object.values(shim)) for (const key of Object.keys(map)) map[key] = docsPath(map[key])
writeFileSync(join(wiki, 'public/redirects.json'), JSON.stringify(shim))
// Addresses from before docs/: hosts without redirect rules serve 404.html.
writeFileSync(join(wiki, 'public/404.html'), `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>96 Toolkit</title><style>body{margin:0;padding:48px 24px;font:18px/1.6 Georgia,serif;background:#EDE6DA;color:#110F15}a{color:#276A9E}</style><script>var m=location.pathname.match(/^(.*?\\/(?:en|it))\\/(start|plugins|skills|agents|concepts|resources)(\\/.*)?$/);if(m)location.replace(m[1]+'/docs/'+(m[2]==='start'?'':m[2]+(m[3]||'/'))+location.search+location.hash)</script><p>Page not found / Pagina non trovata. <a href="${(process.env.BASE_PATH || '/').replace(/\/$/, '')}/en/">96 Toolkit</a></p>\n`)

// ---------- explicit prerender pages (lang-relative, no base prefix) ----------
const oldPluginNames = Object.keys(renamed)
const pages = ['/']
for (const lang of ['en', 'it']) {
  pages.push(`/${lang}`, `/${lang}/docs/plugins`, `/${lang}/docs/skills`, `/${lang}/docs/agents`, `/${lang}/docs/concepts`, `/${lang}/docs/commands`, `/${lang}/docs`, `/${lang}/docs/resources/faq`, `/${lang}/docs/resources/troubleshooting`, `/${lang}/docs/resources/changelog`)
  for (const p of plugins) pages.push(`/${lang}/docs/plugins/${p.name}`)
  for (const p of plugins) if (p.sections.startHere) pages.push(`/${lang}/docs/plugins/${p.name}/get-started`)
  for (const old of oldPluginNames) pages.push(`/${lang}/docs/plugins/${old}`)
  for (const s of skills) {
    pages.push(`/${lang}/docs/plugins/${s.plugin}/skills/${s.name}`)
    pages.push(`/${lang}/docs/skills/${s.name}`)
  }
  for (const a of agents) pages.push(`/${lang}/docs/agents/${a.name}`)
  for (const c of concepts) pages.push(`/${lang}/docs/concepts/${c.slug}`)
}
writeFileSync(join(wiki, 'src/generated/pages.json'), JSON.stringify(pages))

// ---------- vercel.json (documented option; not deployed) ----------
const vercel = {
  $schema: 'https://openapi.vercel.sh/vercel.json',
  framework: null,
  buildCommand: 'npm run build',
  ignoreCommand: 'git diff --quiet HEAD^ HEAD -- .',
  outputDirectory: 'dist/client',
  cleanUrls: true,
  trailingSlash: true,
  redirects: [
    { source: '/', destination: '/en/', permanent: false },
    // `{/}?`: trailingSlash adds the slash before these rules are matched.
    ...skills.map((s) => ({
      source: `/skills/${s.name}{/}?`,
      destination: `/en/docs/plugins/${s.plugin}/skills/${s.name}/`,
      permanent: true,
    })),
    ...Object.entries(renamed).flatMap(([oldName, newName]) =>
      ['en', 'it'].flatMap((lang) =>
        [`/${lang}/plugins/${oldName}`, `/${lang}/docs/plugins/${oldName}`].map((source) => ({
          source: `${source}{/}?`,
          destination: `/${lang}/docs/plugins/${newName}/`,
          permanent: true,
        })),
      ),
    ),
    // Renamed skills and concept pages. Before the rules below, which keep the old name.
    ...Object.entries(movedSkills).flatMap(([oldName, newName]) => {
      const { plugin } = skillByName[newName]
      const from = movedFromPlugin[oldName] ?? plugin
      const to = (lang) => `/${lang}/docs/plugins/${plugin}/skills/${newName}/`
      return [
        { source: `/skills/${oldName}{/}?`, destination: to('en'), permanent: true },
        ...['en', 'it'].flatMap((lang) =>
          [`/${lang}/skills/${oldName}`, `/${lang}/docs/skills/${oldName}`,
            `/${lang}/plugins/${from}/skills/${oldName}`, `/${lang}/docs/plugins/${from}/skills/${oldName}`].map((source) => ({
            source: `${source}{/}?`,
            destination: to(lang),
            permanent: true,
          })),
        ),
      ]
    }),
    ...['en', 'it'].flatMap((lang) => ['', '/docs'].map((base) => ({
      source: `/${lang}${base}/concepts/designing-visual{/}?`, // renames-skip
      destination: `/${lang}/docs/concepts/visual-designing/`,
      permanent: true,
    }))),
    // Removed skills land on their plugin.
    ...Object.entries(removedSkills).flatMap(([name, plugin]) => [
      { source: `/skills/${name}{/}?`, destination: `/en/docs/plugins/${plugin}/`, permanent: true },
      ...['en', 'it'].flatMap((lang) =>
        [`/${lang}/skills/${name}`, `/${lang}/docs/skills/${name}`, `/${lang}/plugins/${plugin}/skills/${name}`,
          `/${lang}/docs/plugins/${plugin}/skills/${name}`].map((source) => ({
          source: `${source}{/}?`,
          destination: `/${lang}/docs/plugins/${plugin}/`,
          permanent: true,
        })),
      ),
    ]),
    // The changelog page is gone. Before the rules below, which would keep its path.
    ...['en', 'it'].flatMap((lang) => ['', '/docs'].map((base) => ({
      source: `/${lang}${base}/resources/changelog{/}?`,
      destination: `/${lang}/docs/`,
      permanent: true,
    }))),
    // Addresses from before docs/.
    ...['en', 'it'].flatMap((lang) => [
      { source: `/${lang}/start{/}?`, destination: `/${lang}/docs/`, permanent: true },
      ...['plugins', 'skills', 'agents', 'concepts', 'resources'].flatMap((part) => [
        // resources has no index page.
        ...(part === 'resources' ? [] : [{ source: `/${lang}/${part}{/}?`, destination: `/${lang}/docs/${part}/`, permanent: true }]),
        { source: `/${lang}/${part}/:path+{/}?`, destination: `/${lang}/docs/${part}/:path+/`, permanent: true },
      ]),
    ]),
  ],
  headers: [
    {
      source: '/assets/(.*)',
      headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
    },
  ],
}
writeFileSync(join(wiki, 'vercel.json'), JSON.stringify(vercel, null, 2) + '\n')

console.log(
  `generated: ${plugins.length} plugins, ${skills.length} public skills ` +
    `(${allSkills.length} index - ${soulSkills.length} souls), ` +
    `${agents.length} agents, ${commands.length} commands, ${concepts.length} concepts, ${pages.length} prerender pages, ` +
    `${searchIndex.length} search entries, ${vercel.redirects.length} vercel redirects`,
)
