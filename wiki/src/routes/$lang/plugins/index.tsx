import { createFileRoute, notFound } from '@tanstack/react-router'
import { useState } from 'react'
import { Margin, PluginRow } from '../../../components/ui'
import { counts, plugins } from '../../../lib/data'
import { isLang, t, type Lang } from '../../../lib/i18n'

export const Route = createFileRoute('/$lang/plugins/')({
  loader: ({ params }) => {
    if (!isLang(params.lang)) throw notFound()
    return { lang: params.lang as Lang }
  },
  head: () => ({ meta: [{ title: '01 Plugins — 96 Toolkit*' }] }),
  component: PluginsIndex,
})

const FILTERS = [
  ['all', () => true],
  ['roles', (p: any) => p.kind === 'role'],
  ['libraries', (p: any) => p.kind === 'library'],
  ['infra', (p: any) => p.kind === 'enforced' || ['adapters', 'admin', 'guard', 'souls'].includes(p.name)],
] as const

function PluginsIndex() {
  const { lang } = Route.useLoaderData()
  const s = t(lang)
  const [filter, setFilter] = useState<string>('all')
  const shown = plugins.filter((p) => FILTERS.find(([k]) => k === filter)![1](p))
  return (
    <main className="page">
      <Margin>
        <div>
          <span className="k">{counts.plugins}</span> {s.plugins.toLowerCase()}
        </div>
        <div>
          <span className="k">{counts.publicSkills}</span> {s.publicSkills}
        </div>
        <br />
        <div>01 / 05</div>
      </Margin>
      <section>
        <p className="crumb">01 {s.plugins}</p>
        <h1>{s.plugins}</h1>
        <p className="note">{s.ownerLine}</p>
        <div className="filters">
          {FILTERS.map(([key]) => (
            <button
              key={key}
              type="button"
              className={filter === key ? 'on' : ''}
              onClick={() => setFilter(key)}
            >
              {(s as any)[key]}
            </button>
          ))}
          <span className="note">
            {shown.length} {s.of} {plugins.length}
          </span>
        </div>
        <ol className="index">
          {shown.map((p) => (
            <PluginRow key={p.name} lang={lang} plugin={p} />
          ))}
        </ol>
      </section>
    </main>
  )
}
