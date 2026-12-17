import { createFileRoute, notFound } from '@tanstack/react-router'
import { useMemo, useState } from 'react'
import { Margin, SkillRow } from '../../../components/ui'
import { counts, plugins, skills } from '../../../lib/data'
import { isLang, t, type Lang } from '../../../lib/i18n'
// @ts-ignore plain-JS module shared with scripts/verify.mjs
import { searchEntries } from '../../../lib/search.js'

export const Route = createFileRoute('/$lang/skills/')({
  loader: ({ params }) => {
    if (!isLang(params.lang)) throw notFound()
    return { lang: params.lang as Lang }
  },
  head: () => ({ meta: [{ title: '02 Skills — 96 Toolkit*' }] }),
  component: SkillsIndex,
})

function SkillsIndex() {
  const { lang } = Route.useLoaderData()
  const s = t(lang)
  const [q, setQ] = useState('')
  const [plugin, setPlugin] = useState('all')
  const entries = useMemo(
    () =>
      skills.map((sk) => ({
        ...sk,
        type: 'skill',
        title: sk.name,
        text: `${sk.description} ${sk.intents.join(' ')}`,
        path: `plugins/${sk.plugin}/skills/${sk.name}/`,
      })),
    [],
  )
  const byPlugin = plugin === 'all' ? entries : entries.filter((e) => e.plugin === plugin)
  const shown = q ? searchEntries(byPlugin, q, byPlugin.length) : byPlugin
  const withSkills = plugins.filter((p) => p.skillCount > 0)
  return (
    <main className="page">
      <Margin>
        <div>
          <span className="k">{counts.publicSkills}</span> {s.publicSkills}
        </div>
        <div>
          <span className="k">{counts.indexSkills}</span> index
        </div>
        <div>
          − <span className="k">{counts.soulSkills}</span> souls
        </div>
        <div>
          − <span className="k">{counts.adminSkills}</span> admin
        </div>
        <br />
        <div>02 / 05</div>
      </Margin>
      <section>
        <p className="crumb">02 {s.skills}</p>
        <h1>{s.skills}</h1>
        {lang === 'it' ? <p className="note">{s.dataInEnglish}</p> : null}
        <input
          className="search"
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={s.searchSkills}
          aria-label={s.searchSkills}
        />
        <div className="filters">
          <button
            type="button"
            className={plugin === 'all' ? 'on' : ''}
            aria-pressed={plugin === 'all'}
            onClick={() => setPlugin('all')}
          >
            {s.all}
          </button>
          {withSkills.map((p) => (
            <button
              key={p.name}
              type="button"
              className={plugin === p.name ? 'on' : ''}
              aria-pressed={plugin === p.name}
              onClick={() => setPlugin(p.name)}
            >
              {p.name}
            </button>
          ))}
        </div>
        <p className="note" aria-live="polite">
          {shown.length} {s.of} {counts.publicSkills}
        </p>
        <ol className="index">
          {shown.map((sk: any, i: number) => (
            <SkillRow
              key={sk.name}
              lang={lang}
              skill={sk}
              n={String(i + 1).padStart(3, '0')}
            />
          ))}
        </ol>
      </section>
    </main>
  )
}
