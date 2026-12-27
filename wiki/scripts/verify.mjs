// Post-build verification over the static output. Run in CI after build:
//   node scripts/verify.mjs dist/client
// Checks page counts vs the registry, internal links, leo- exceptions,
// search samples and the no-paid-promise / owner grammar. Exits non-zero
// on any failure.
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { searchEntries } from '../src/modules/_shared/lib/search.js'

const here = dirname(fileURLToPath(import.meta.url))
const wiki = join(here, '..')
const dist = join(wiki, process.argv[2] || 'dist/client')
const base = (process.env.BASE_PATH || '/').replace(/\/$/, '')
let failures = 0
const check = (label, ok, detail = '') => {
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${label}${detail ? ` — ${detail}` : ''}`)
  if (!ok) failures++
}

// --- counts vs registry ---
const index = JSON.parse(readFileSync(join(wiki, '../index.json'), 'utf8'))
const marketplace = JSON.parse(
  readFileSync(join(wiki, '../.claude-plugin/marketplace.json'), 'utf8'),
)
const skillRows = index.skills.filter((s) => s.path.includes('/skills/'))
const souls = skillRows.filter((s) => /(-agent-soul|-soul|-template)$/.test(s.name)).length
// use-case workflows have skill-style pages too
const workflowCount = marketplace.plugins.reduce((n, p) => {
  const dir = join(wiki, '../plugins', p.name, 'workflows')
  return n + (existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith('.yml')).length : 0)
}, 0)
const publicSkills = skillRows.length - souls + workflowCount
console.log(
  `registry: ${marketplace.plugins.length} plugins, ${skillRows.length} index skills ` +
    `- ${souls} souls + ${workflowCount} workflows = ${publicSkills} public, ${index.agents.length} agents`,
)


// --- curated sections, groups and jobs (data.json) ---
const data = JSON.parse(readFileSync(join(wiki, 'src/generated/data.json'), 'utf8'))
{
  const groupCount = Object.fromEntries(data.plugins.map((p) => [p.name, 0]))
  for (const g of data.groups) for (const pn of g.plugins) groupCount[pn] = (groupCount[pn] ?? 0) + 1
  const badGroups = Object.entries(groupCount).filter(([, n]) => n !== 1).map(([pn]) => pn)
  check('every plugin is in exactly one purpose group', badGroups.length === 0, badGroups.join(', '))
  const noSection = data.skills.filter((s) => !['guides', 'reference'].includes(s.section)).map((s) => s.name)
  check('every public skill has a section', noSection.length === 0, noSection.slice(0, 5).join(', '))
  const badJobs = data.jobs.filter(([, pn, sk]) => {
    const pl = data.plugins.find((p) => p.name === pn)
    return !pl || (sk !== null && !pl.skills.includes(sk))
  })
  check('every job names a real plugin and skill', badJobs.length === 0, badJobs.map((j) => j[0]).join(', '))
  const badConcepts = data.concepts.filter((c) => c.plugin && !data.plugins.some((p) => p.name === c.plugin))
  check('every concept plugin exists', badConcepts.length === 0, badConcepts.map((c) => c.slug).join(', '))
}

const pages = JSON.parse(readFileSync(join(wiki, 'src/generated/pages.json'), 'utf8'))
const fileFor = (p) =>
  p === '/' ? join(dist, 'index.html') : join(dist, p.replace(/^\//, ''), 'index.html')
const missing = pages.filter((p) => !existsSync(fileFor(p)))
check('all explicit prerender pages exist', missing.length === 0,
  `${pages.length - missing.length}/${pages.length}${missing.length ? ' missing: ' + missing.slice(0, 5).join(', ') : ''}`)

const byType = {}
for (const p of pages) {
  const parts = p.split('/').filter(Boolean)
  const seg = parts[1] === 'docs' ? [parts[0], ...parts.slice(2)] : parts
  let type = 'root'
  if (parts.length === 2 && parts[1] === 'docs') type = 'start'
  else if (seg.length === 1) type = 'home'
  else if (seg[1] === 'plugins' && seg.length === 2) type = 'plugins-index'
  else if (seg[1] === 'plugins' && seg.length === 3)
    type = marketplace.plugins.some((m) => m.name === seg[2]) ? 'plugin' : 'old-plugin-redirect'
  else if (seg[1] === 'plugins' && seg.length === 5) type = 'skill'
  else if (seg[1] === 'skills' && seg.length === 2) type = 'skills-index'
  else if (seg[1] === 'skills') type = 'skill-alias'
  else if (seg[1] === 'agents' && seg.length === 2) type = 'agents-index'
  else if (seg[1] === 'agents') type = 'agent'
  else if (seg[1] === 'concepts' && seg.length === 2) type = 'concepts-index'
  else if (seg[1] === 'concepts') type = 'concept'
  else if (seg[1] === 'commands') type = 'commands'
  else if (seg[1] === 'resources') type = 'resource'
  if (seg.at(-1) === 'get-started') type = 'get-started'
  byType[type] = (byType[type] || 0) + 1
}
console.log('pages by type:', JSON.stringify(byType))
check('plugin pages = registry x2 langs', byType.plugin === marketplace.plugins.length * 2)
check('skill pages = public skills x2 langs', byType.skill === publicSkills * 2)
check('agent pages = registry x2 langs', byType.agent === index.agents.length * 2)
check('concept pages = generated concepts x2 langs', byType.concept === data.concepts.length * 2)
check('one commands page per language', byType.commands === 2)
check('get-started pages = plugins with a first page x2 langs', byType['get-started'] === data.plugins.filter((p) => p.sections.startHere).length * 2)

// --- walk output ---
const files = []
const walk = (dir) => {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name)
    if (e.isDirectory()) walk(p)
    else files.push(p)
  }
}
walk(dist)
const totalBytes = files.reduce((n, f) => n + statSync(f).size, 0)
console.log(`output: ${files.length} files, ${(totalBytes / 1024 / 1024).toFixed(2)} MiB total`)
const htmlFiles = files.filter((f) => f.endsWith('.html') && f !== join(dist, '404.html')) // the old-address redirect
check('html files = explicit pages (no duplicates)', htmlFiles.length === pages.length,
  `${htmlFiles.length} html vs ${pages.length} pages`)

// --- internal links ---
const broken = []
for (const f of htmlFiles) {
  const html = readFileSync(f, 'utf8')
  for (const m of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    let url = m[1]
    if (/^(https?:|mailto:|#|data:)/.test(url)) continue
    url = url.split('#')[0].split('?')[0]
    if (!url) continue
    if (base && url.startsWith(base + '/')) url = url.slice(base.length)
    if (!url.startsWith('/')) continue
    const rel = url.replace(/^\//, '')
    const candidates = [
      join(dist, rel),
      join(dist, rel, 'index.html'),
      join(dist, rel.replace(/\/$/, '') + '.html'),
    ]
    if (!candidates.some((c) => existsSync(c) && statSync(c).isFile()))
      broken.push(`${f.replace(dist, '')} -> ${m[1]}`)
  }
}
check('internal links resolve', broken.length === 0,
  broken.length ? `${broken.length} broken, first: ${broken.slice(0, 5).join(' | ')}` : '0 broken')

// --- leo- exceptions: redirect shim/map, old-id pages, migration prose ---
// The Pages base path itself may contain "leo-" (the repo is still named
// 96-toolkit, so base_path is /96-toolkit and it appears in
// every href/src/font URL). That is the host path, not a content residue:
// strip base-path occurrences before scanning, keep the gate strict on
// everything else.
const leoFiles = files.filter((f) => {
  const content = readFileSync(f, 'utf8')
  return (base ? content.split(base).join('') : content).includes('leo-')
})
const allowed = (rel) =>
  rel === 'redirects.json' ||
  /^(en|it)\/docs\/plugins\/leo-[a-z-]+\/index\.html$/.test(rel) ||
  /^(en|it)\/(index\.html|docs\/index\.html)$/.test(rel) ||
  /^(en|it)\/docs\/resources\/(faq|troubleshooting)\/index\.html$/.test(rel) || // rename history is the content
  /^assets\/.*\.js$/.test(rel) // bundle carries oldPluginRenames + shim + migration copy
const leoBad = leoFiles.map((f) => f.replace(dist + '/', '')).filter((r) => !allowed(r))
check('leo- only in motivated exceptions', leoBad.length === 0,
  `${leoFiles.length} files with leo- (shim map, old-id redirect pages, migration notes, bundle); unexpected: ${leoBad.join(', ') || 'none'}`)

// --- no paid promise / owner grammar (decision A, 2026-12-17) ---
const home = readFileSync(join(dist, 'en/index.html'), 'utf8')
check('descriptor without paid clause',
  home.includes('A dev toolkit of AI plugins by Leonardo Bonaventura.') &&
    !home.includes('some pieces are paid'))
check('signature on home', home.includes('by Leonardo Bonaventura'))
check('no container line on home', !home.includes('The toolkit is the container'))
const paidDeclared = marketplace.plugins.filter((p) => p.paid === true)
check('no piece marked paid (none declared)', paidDeclared.length === 0,
  `${paidDeclared.length} paid in marketplace`)
const startEn = readFileSync(join(dist, 'en/docs/index.html'), 'utf8')
check('start: no superpowers companion, no paid section',
  !/superpowers/i.test(startEn) && !startEn.includes('some pieces are paid'))
// Commands render word by word (they only wrap between words): read them as text.
const commandText = (html) => html.replace(/<code[^>]*>[\s\S]*?<\/code>/g, (m) => m.replace(/<[^>]+>/g, ''))
const adminPage = readFileSync(join(dist, 'en/docs/plugins/release/index.html'), 'utf8')
check('release owner listed-not-offered, no install command',
  adminPage.includes('listed, not offered') && !commandText(adminPage).includes('claude plugin install release'))
const qaPage = readFileSync(join(dist, 'en/docs/plugins/qa/index.html'), 'utf8')
check('qa page has install + sign-off skill',
  commandText(qaPage).includes('claude plugin install qa@96-toolkit') && qaPage.includes('/skills/'))
const itConcept = readFileSync(join(dist, 'it/docs/concepts/policy-and-mechanism/index.html'), 'utf8')
check('it fallback declared in Italian', itConcept.includes('non ancora tradotto'))

// --- search samples on the generated index ---
const searchIndex = JSON.parse(readFileSync(join(dist, 'search-index.json'), 'utf8'))
console.log(`search index: ${searchIndex.length} entries`)
const samples = [
  ['sign-off', 'sign-off-giving'],
  ['dependabot', 'use-case-triage-dependabot'],
  ['qa', 'qa'],
  ['release', null],
  ['design', null],
  ['tracker issue', 'issue-tracker-creating'],
]
for (const [q, expected] of samples) {
  const hits = searchEntries(searchIndex, q, 5)
  console.log(`search "${q}" -> ${hits.map((h) => `${h.type}:${h.name}`).join(', ') || '(none)'}`)
  if (expected)
    check(`search "${q}" finds ${expected} in top 5`,
      hits.some((h) => h.name === expected))
  else check(`search "${q}" returns results`, hits.length > 0)
}

// --- shell on every built page: skip link first, one main, one h1 ---
{
  const htmlFiles = []
  const walkHtml = (d) => {
    for (const f of readdirSync(d)) {
      const full = join(d, f)
      if (statSync(full).isDirectory()) walkHtml(full)
      else if (f === 'index.html') htmlFiles.push(full)
    }
  }
  walkHtml(dist)
  const bad = []
  for (const f of htmlFiles) {
    const html = readFileSync(f, 'utf8')
    if (/http-equiv="refresh"/i.test(html)) continue // redirect pages (old ids, skill aliases)
    const firstLink = html.match(/<a\b[^>]*href="([^"]*)"/)
    const mains = (html.match(/<main\b/g) || []).length
    const h1s = (html.match(/<h1\b/g) || []).length
    if (!firstLink || firstLink[1] !== '#page-title' || mains !== 1 || h1s !== 1)
      bad.push(`${f.replace(dist, '')} (first link ${firstLink?.[1]}, main ${mains}, h1 ${h1s})`)
  }
  const dupIds = []
  for (const f of htmlFiles) {
    const ids = [...readFileSync(f, 'utf8').matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])
    const dup = ids.filter((x, i) => ids.indexOf(x) !== i)
    if (dup.length) dupIds.push(`${f.replace(dist, '')}: ${[...new Set(dup)].join(',')}`)
  }
  check('no duplicate element ids on any page', dupIds.length === 0, `${dupIds.length} pages: ${dupIds.slice(0, 3).join('; ')}`)
  check('every page: skip link first, exactly one main and one h1', bad.length === 0,
    `${htmlFiles.length - bad.length}/${htmlFiles.length}${bad.length ? ' bad: ' + bad.slice(0, 3).join('; ') : ''}`)
}

// --- plugin docs pages: sections, skill page anatomy, install rules ---
{
  const read = (rel) => {
    const f = join(dist, rel, 'index.html')
    return existsSync(f) ? readFileSync(f, 'utf8') : ''
  }
  // Every docs page: the same sidebar groups, and the right column.
  const GROUPS = 'get-started,plugins,concepts,reference,resources'
  const sidebarGroups = (html) => {
    const at = html.indexOf('aria-label="Sections"')
    const nav = at < 0 ? '' : html.slice(at).split('</nav>')[0]
    return [...nav.matchAll(/data-group="([^"]+)"/g)].map((m) => m[1]).join(',')
  }
  const docsPages = pages.filter((p) => /^\/(en|it)\/docs(\/|$)/.test(p)).map((p) => [p, readFileSync(fileFor(p), 'utf8')])
    .filter(([, html]) => !/http-equiv="refresh"/i.test(html))
  const drifted = docsPages.filter(([p, html]) => sidebarGroups(p.startsWith('/it/') ? html.replace('aria-label="Sezioni"', 'aria-label="Sections"') : html) !== GROUPS).map(([p]) => p)
  check('every docs page has the same sidebar', docsPages.length > 0 && drifted.length === 0, `${drifted.length}: ${drifted.slice(0, 3).join(', ')}`)
  const lost = docsPages.filter(([, html]) => {
    const at = html.search(/aria-label="(Sections|Sezioni)"/)
    return at < 0 || !html.slice(at).split('</nav>')[0].includes('aria-current="page"')
  }).map(([p]) => p)
  check('every docs page marks its own row in the sidebar', lost.length === 0, `${lost.length}: ${lost.slice(0, 12).join(', ')}`)
  {
    const wrong = data.skills.filter((sk) => {
      const users = data.agents.filter((a) => a.preloaded.some((x) => x.name === sk.name))
      if (!users.length) return false
      const after = read(`en/docs/plugins/${sk.plugin}/skills/${sk.name}`).split('id="used-by"')[1] ?? ''
      return !users.every((a) => after.includes(`/docs/agents/${a.name}/`))
    }).map((sk) => sk.name)
    check('a skill page lists the agents that preload it', wrong.length === 0, `${wrong.length}: ${wrong.slice(0, 4).join(', ')}`)
  }
  const noRail = docsPages.filter(([, html]) => !html.includes('data-docs-rail')).map(([p]) => p)
  check('every docs page has the right column', noRail.length === 0, `${noRail.length}: ${noRail.slice(0, 3).join(', ')}`)
  check('the landing page has no docs sidebar', sidebarGroups(read('en')) === '')

  const expanded = docsPages.filter(([, html]) => html.includes('data-group-part')).map(([p]) => p)
  check('no plugin row is expanded in the sidebar', expanded.length === 0, expanded.slice(0, 3).join(', '))

  const unlisted = data.skills.filter((sk) => !read(`en/docs/plugins/${sk.plugin}`).includes(`/docs/plugins/${sk.plugin}/skills/${sk.name}/"`)).map((sk) => sk.name)
  check('every plugin page links each of its skills', unlisted.length === 0, `${unlisted.length}: ${unlisted.slice(0, 4).join(', ')}`)
  const badSkill = []
  const refInstall = []
  for (const sk of data.skills) {
    const html = read(`en/docs/plugins/${sk.plugin}/skills/${sk.name}`)
    const steps = html.includes('id="steps"')
    if (!html.includes('id="identifier"') || steps !== (sk.kind === 'use-case') || html.includes('id="details"')) badSkill.push(sk.name)
    if (commandText(html).includes('claude plugin install')) refInstall.push(sk.name)
  }
  check('skill pages: an identifier, steps on use cases only, no details', badSkill.length === 0, badSkill.slice(0, 5).join(', '))
  check('no skill page carries an install command', refInstall.length === 0, refInstall.slice(0, 5).join(', '))

  check('en/docs/plugins/release has no install command', !commandText(read(`en/docs/plugins/release`)).includes('claude plugin install'))
  check('agent prototype-reviewer page shows its manager', read(`en/docs/agents/prototype-reviewer`).includes('manager-entry'))
  const skillDirs = data.skills.filter((sk) => existsSync(join(dist, 'en/docs/plugins', sk.plugin, 'skills', sk.name, 'index.html'))).length
  check('skill page count equals public skills', skillDirs === data.skills.length, `${skillDirs}/${data.skills.length} (en)`)
}

// --- home: plugins by purpose (each exactly once), jobs, three paths (hero and header) ---
{
  const homeHtml = readFileSync(join(dist, 'en/index.html'), 'utf8')
  const region = (id) => {
    const at = homeHtml.indexOf(`id="${id}"`)
    return at < 0 ? '' : homeHtml.slice(at).split('</section>')[0]
  }
  const purpose = region('by-purpose')
  const notOnce = data.plugins.filter((p) => (purpose.split(`/en/docs/plugins/${p.name}/"`).length - 1) !== 1).map((p) => p.name)
  check('home lists every plugin exactly once, grouped by purpose', purpose !== '' && notOnce.length === 0, notOnce.slice(0, 5).join(', '))
  const jobs = region('jobs')
  const missingJobs = data.jobs.filter(([label]) => !jobs.includes(label.replace(/&/g, '&amp;'))).map((j) => j[0])
  check('home lists every job', jobs !== '' && missingJobs.length === 0, missingJobs.join(', '))
  const mainOf = (html) => html.slice(html.indexOf('<main'), html.indexOf('</main>'))
  check('home shows how a request runs in four steps, and no session panel',
    (region('jobs') !== '' && (homeHtml.split('aria-labelledby="scene-title"')[1] ?? '').split('</section>')[0].split('<li').length === 5) && !homeHtml.includes('<figure'))
  check('home leads to the docs and to browse by job', ['/en/docs', '#jobs'].every((x) => [x, `${x}/`].some((h) => mainOf(homeHtml).includes(`href="${base}${h}"`) || mainOf(homeHtml).includes(`href="${h}"`))))
  const startHtml = readFileSync(join(dist, 'en/docs/index.html'), 'utf8')
  const article = startHtml.slice(startHtml.indexOf('<article'), startHtml.indexOf('</article>'))
  check('start page is a Get started page', commandText(article).includes('claude plugin marketplace add'))
}

// --- concepts, reference index and resources ---
{
  const root = dist
  const page = (rel) => (existsSync(join(root, rel, 'index.html')) ? readFileSync(join(root, rel, 'index.html'), 'utf8') : '')
  const missingRes = []
  for (const lang of ['en', 'it'])
    for (const r of ['faq', 'troubleshooting']) {
      const html = page(`${lang}/docs/resources/${r}`)
      if (!html.includes('id="page-title"') || !html.includes('leo-agent-plugins') || html.includes('renames-skip')) missingRes.push(`${lang}/${r}`) // renames-skip
    }
  check('resources pages exist in en and it and name the old marketplace', missingRes.length === 0, missingRes.join(', '))
  const itBad = ['faq', 'troubleshooting'].filter((r) => !page(`it/docs/resources/${r}`).includes('non ancora tradotto'))
  check('it resources pages carry the Italian fallback note', itBad.length === 0, itBad.join(', '))
  const vercel = JSON.parse(readFileSync(join(wiki, 'vercel.json'), 'utf8')).redirects
  const gone = ['en', 'it'].filter((lang) => !/http-equiv="refresh"/.test(page(`${lang}/docs/resources/changelog`)) ||
    !vercel.some((r) => r.source.startsWith(`/${lang}/docs/resources/changelog`) && r.destination === `/${lang}/docs/`))
  check('the changelog address redirects', gone.length === 0, gone.join(', '))
  const withMarginalia = files.filter((f) => f.endsWith('.html') && readFileSync(f, 'utf8').includes('Marginalia')).map((f) => f.replace(dist, ''))
  check('no built page contains "Marginalia"', withMarginalia.length === 0, withMarginalia.slice(0, 3).join(', '))
  const noEyebrow = data.concepts.filter((c) => !page(`en/docs/concepts/${c.slug}`).includes('>Concepts</span>')).map((c) => c.slug)
  check('every concept page has the Concepts eyebrow', noEyebrow.length === 0, noEyebrow.join(', '))
  const faq = page('en/docs/resources/faq')
  check('FAQ page keeps its six questions', (faq.match(/<h2 id="/g) || []).length >= 6)

  // --- commands: one card per command, each opening its use case ---
  for (const lang of ['en', 'it']) {
    const html = page(`${lang}/docs/commands`)
    const lost = data.commands.filter((c) => !html.includes(`/${lang}/docs/plugins/${c.plugin}/skills/${c.useCase}/"`)).map((c) => c.name)
    check(`${lang} commands page opens every use case`, data.commands.length > 0 && lost.length === 0, lost.slice(0, 5).join(', '))
  }

  const typed = readdirSync(join(wiki, '../plugins/admin/commands')).map((f) => f.replace(/\.md$/, ''))
  const unshown = typed.filter((n) => !data.commands.some((c) => c.name === n))
  check('every admin command is on the commands page', typed.length > 0 && unshown.length === 0, unshown.slice(0, 5).join(', '))
  // the search palette finds a command's icon by this name
  const noIcon = data.commands.filter((c) => !data.icons.skills[`use-case-${c.name}`]).map((c) => c.name)
  check('every command has a palette icon', noIcon.length === 0, noIcon.slice(0, 5).join(', '))

  // --- icons: every <use> names a symbol of the sprite ---
  const sprite = readFileSync(join(dist, 'icons.svg'), 'utf8')
  const symbols = new Set([...sprite.matchAll(/<symbol id="([^"]+)"/g)].map((m) => m[1]))
  const unknownIcons = new Set()
  for (const f of files.filter((x) => x.endsWith('.html')))
    for (const m of readFileSync(f, 'utf8').matchAll(/icons\.svg#([^"]*)"/g)) if (!symbols.has(m[1])) unknownIcons.add(m[1])
  const drawn = (page('en/docs/skills').match(/icons\.svg#/g) || []).length
  check('the skills page draws an icon per skill', drawn >= data.skills.length, `${drawn}/${data.skills.length}`)
  check('every icon on a page is in the sprite', symbols.size > 0 && unknownIcons.size === 0, [...unknownIcons].slice(0, 5).join(', '))
}

// --- every class used in src exists in the built CSS (no silent unstyled elements) ---
{
  const { execFileSync } = await import('node:child_process')
  let out = ''
  try {
    out = execFileSync('node', [join(here, 'class-check.mjs'), process.argv[2] || 'dist/client'], { cwd: wiki, encoding: 'utf8' }).trim()
  } catch (e) {
    out = `class-check failed: ${e.message}`
  }
  check('every className in src resolves to built CSS', out === '', out.split('\n').slice(0, 5).join(' | '))
}

// --- Italian chrome parity ---
{
  const root = dist
  const page = (rel) => (existsSync(join(root, rel, 'index.html')) ? readFileSync(join(root, rel, 'index.html'), 'utf8') : '')
  const sample = [['plugin', 'docs/plugins/qa'], ['skill', 'docs/plugins/qa/skills/sign-off-giving']]
  const bad = []
  for (const [label, rel] of sample) {
    const it = page(`it/${rel}`)
    if (!it.includes('aria-label="Sezioni"')) bad.push(`${label}: no Sezioni`)
    if (!it.includes(`href="${base}/en/${rel}/"`)) bad.push(`${label}: language switch does not point to en/${rel}/`)
  }
  const home = page('it')
  if (!home.includes('Cerca per lavoro') || !home.includes('Plugin per scopo')) bad.push('home: not in Italian')
  if (!home.includes(`href="${base}/en/"`)) bad.push('home: language switch')
  check('it chrome: Sezioni on docs pages, Italian home, language switch to the same en path', bad.length === 0, bad.join('; '))
}

// --- old URLs and redirects ---
{
  const root = dist
  const has = (rel) => existsSync(join(root, rel, 'index.html'))
  check('skill alias and canonical pages both exist', has('en/docs/skills/sign-off-giving') && has('en/docs/plugins/qa/skills/sign-off-giving'))
  const [oldId, newId] = Object.entries(marketplace.renames || {}).find(([o, n]) => o !== n) ?? []
  const oldPlugin = has(`en/docs/plugins/${oldId}`) ? readFileSync(join(root, `en/docs/plugins/${oldId}/index.html`), 'utf8') : ''
  check('an old plugin id still redirects', new RegExp(`http-equiv="refresh"[^>]*plugins/${newId}/`).test(oldPlugin), oldPlugin ? '' : 'page missing')
  const redirects = existsSync(join(root, 'redirects.json')) ? JSON.parse(readFileSync(join(root, 'redirects.json'), 'utf8')) : { skills: {} }
  check('redirects.json maps an old skill name', Object.keys(redirects.skills || {}).some((k) => k.startsWith('leo-')), `${Object.keys(redirects.skills || {}).length} skills`)
  const scrolling = []
  const walkSrc = (d) => {
    for (const f of readdirSync(d)) {
      const full = join(d, f)
      if (statSync(full).isDirectory()) { if (f !== 'generated') walkSrc(full) }
      else if (/\.(tsx?|jsx?)$/.test(f) && readFileSync(full, 'utf8').includes('scrollIntoView')) scrolling.push(full.replace(wiki, ''))
    }
  }
  walkSrc(join(wiki, 'src'))
  check('no scrollIntoView in src (hash links and scroll-margin do the work)', scrolling.length === 0, scrolling.join(', '))
}

// --- classes only the design-system components use: missing when Tailwind stops
// scanning the library or the theme drops the phone breakpoint (doubled nav) ---
{
  const css = readdirSync(join(dist, 'assets'))
    .filter((f) => f.endsWith('.css'))
    .map((f) => readFileSync(join(dist, 'assets', f), 'utf8'))
    .join('')
  const missing = ['.max-phone\\:hidden', '.wide\\:block', '.h-header', '.rail\\:block'].filter((c) => !css.includes(c))
  check('library component classes are in the built CSS', missing.length === 0, missing.join(', '))
  // A theme without its base layer renders white with bulleted lists, and a
  // library class with no CSS renders unstyled: neither shows up in src.
  check('theme base layer is in the built CSS', /body\{[^}]*background:var\(--color-surface-page\)/.test(css) && /ul,ol\{[^}]*list-style:none/.test(css))
  const defined = new Set([...css.matchAll(/\.((?:\\.|[\w-])+)/g)].map((m) => m[1].replace(/\\/g, '')))
  const markers = new Set(['group', 'check', 'rounded'])
  const rendered = new Set()
  for (const f of files.filter((x) => x.endsWith('.html')))
    for (const m of readFileSync(f, 'utf8').matchAll(/ class="([^"]*)"/g))
      for (const c of m[1].split(/\s+/)) if (c) rendered.add(c.replace(/&amp;/g, '&').replace(/&gt;/g, '>'))
  const unstyled = [...rendered].filter((c) => !defined.has(c) && !markers.has(c)).sort()
  check('every class in the built pages has CSS', unstyled.length === 0, unstyled.slice(0, 10).join(' '))
  // An undefined variable without a fallback silently drops its declaration.
  // rail.css is imported by the wiki; its own names count as declared.
  const rail = readFileSync(join(wiki, 'node_modules/@leobo96/design-system/rail.css'), 'utf8')
  const declared = new Set([...(css + rail).matchAll(/(--[\w-]+)\s*:/g)].map((m) => m[1]))
  const dangling = [...new Set([...css.matchAll(/var\((--[\w-]+)\)/g)].map((m) => m[1]))].filter((v) => !declared.has(v) && !v.startsWith('--tw-'))
  check('every CSS variable in the built CSS is declared', dangling.length === 0, dangling.slice(0, 10).join(' '))
  // A preset the library no longer has renders unstyled text with no class to flag.
  const typography = readFileSync(join(wiki, 'node_modules/@leobo96/design-system/src/components/Typography/Typography.tsx'), 'utf8')
  const roles = new Set([...typography.split('role: {')[1].split('},')[0].matchAll(/^\s*(\w+):/gm)].map((m) => m[1]))
  const unknown = []
  const walkPresets = (dir) => {
    for (const e of readdirSync(dir, { withFileTypes: true })) {
      if (e.isDirectory()) walkPresets(join(dir, e.name))
      else if (e.name.endsWith('.tsx'))
        for (const m of readFileSync(join(dir, e.name), 'utf8').matchAll(/(?:preset=|[tT]itlePreset: |metaPreset: )["'](\w+)["']/g))
          if (!roles.has(m[1])) unknown.push(`${m[1]} ${e.name}`)
    }
  }
  walkPresets(join(wiki, 'src'))
  check('every Typography preset in src is a library role', roles.size > 0 && unknown.length === 0, unknown.slice(0, 5).join(', '))
}

console.log(failures ? `\n${failures} FAILURE(S)` : '\nall checks passed')
process.exit(failures ? 1 : 0)
