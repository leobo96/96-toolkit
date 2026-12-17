import { createFileRoute, notFound } from '@tanstack/react-router'
import { useMemo, useState } from 'react'
import { DocsPage } from '../../../components/docs/DocsPage'
import { SkillRow } from '../../../components/ui'
import { counts, plugins, skills } from '../../../lib/data'
import { isLang, t, type Lang } from '../../../lib/i18n'
import { toolkitSidebar } from '../../../lib/model'
// @ts-ignore plain-JS module shared with scripts/verify.mjs
import { searchEntries } from '../../../lib/search.js'

export const Route = createFileRoute('/$lang/skills/')({
  loader: ({ params }) => {
    if (!isLang(params.lang)) throw notFound()
    return { lang: params.lang as Lang }
  },
  head: () => ({ meta: [{ title: 'Skills — 96 Toolkit*' }] }),
  component: SkillsIndex,
})

function SkillsIndex() {
  const { lang } = Route.useLoaderData()
  const s = t(lang)
  const [q, setQ] = useState('')
  const entries = useMemo(
    () => skills.map((sk) => ({ ...sk, type: 'skill', title: sk.name, text: `${sk.description} ${sk.intents.join(' ')}` })),
    [],
  )
  const shown: any[] = q.trim() ? searchEntries(entries, q, entries.length) : entries
  const withSkills = plugins.filter((p) => shown.some((e) => e.plugin === p.name))
  return (
    <DocsPage
      lang={lang}
      sidebar={toolkitSidebar()}
      href="skills/"
      crumbs={[{ title: s.navReference }, { title: s.allSkills }]}
      type={s.typeReference}
      where={[[s.whereLabelSection, s.navReference], [s.whereLabelType, s.typeReference]]}
      title={s.allSkills}
      tracked={false}
      headings={plugins.filter((p) => p.skillCount > 0).map((p) => ({ id: p.name, title: p.displayName }))}
    >
      <p className="font-mono text-13 text-text-secondary">{counts.publicSkills} {s.publicSkills}</p>
      {lang === 'it' ? <p className="font-mono text-13 text-text-secondary">{s.dataInEnglish}</p> : null}
      <label className="flex flex-col gap-8">
        <span className="font-mono text-13 text-text-secondary">{s.filterSkills}</span>
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={s.searchSkills}
          className="min-h-44 w-full max-w-measure rounded-2 border border-border-subtle bg-surface-page px-12 font-mono text-16 text-text-primary"
        />
      </label>
      <p aria-live="polite" className="font-mono text-13 text-text-secondary">{shown.length} {s.results}</p>
      {shown.length === 0 ? <p className="text-text-secondary">{s.noMatches}</p> : null}
      {withSkills.map((p) => (
        <section key={p.name} className="flex flex-col gap-8">
          <h2 id={p.name} className="scroll-mt-header font-mono text-14 font-normal uppercase tracking-120 text-text-secondary">{p.displayName}</h2>
          <ul>
            {shown.filter((e) => e.plugin === p.name).map((sk) => (
              <SkillRow key={sk.name} lang={lang} skill={sk} />
            ))}
          </ul>
        </section>
      ))}
    </DocsPage>
  )
}
