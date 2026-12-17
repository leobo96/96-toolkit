import { Link, createFileRoute, notFound } from '@tanstack/react-router'
import { useMemo, useState } from 'react'
import { Ast, Install, Margin, PluginRow } from '../../components/ui'
import { basePath, counts, plugins, skills, version } from '../../lib/data'
import { isLang, t, type Lang } from '../../lib/i18n'
// @ts-ignore plain-JS module shared with scripts/verify.mjs
import { searchEntries } from '../../lib/search.js'

export const Route = createFileRoute('/$lang/')({
  loader: ({ params }) => {
    if (!isLang(params.lang)) throw notFound()
    return { lang: params.lang as Lang }
  },
  head: () => ({ meta: [{ title: '96 Toolkit* — wiki' }] }),
  component: Home,
})

function Home() {
  const { lang } = Route.useLoaderData()
  const s = t(lang)
  const [q, setQ] = useState('')
  const entries = useMemo(
    () => [
      ...plugins.map((p) => ({
        type: 'plugin', name: p.name, title: p.displayName, plugin: p.name,
        text: `${p.displayName} ${p.description}`, path: `plugins/${p.name}/`,
      })),
      ...skills.map((sk) => ({
        type: 'skill', name: sk.name, title: sk.name, plugin: sk.plugin,
        text: `${sk.description} ${sk.intents.join(' ')}`,
        path: `plugins/${sk.plugin}/skills/${sk.name}/`,
      })),
    ],
    [],
  )
  const hits = q ? searchEntries(entries, q, 12) : []
  return (
    <main className="page">
      <Margin>
        <div>
          <span className="k">{counts.plugins}</span> {s.plugins.toLowerCase()}
        </div>
        <div>
          <span className="k">{counts.publicSkills}</span> {s.publicSkills}
        </div>
        <div>
          <span className="k">{counts.agents}</span> {s.agents.toLowerCase()}
        </div>
        <div>
          {s.version} <span className="k">{version}</span>
        </div>
        <div>
          {s.license} <span className="k">MIT</span>
        </div>
        <br />
        <div>{s.legend}</div>
        <div>
          <span className="k">owner</span> {s.ownerListed}
        </div>
      </Margin>
      <section>
        <h1>
          96 Toolkit<Ast />
        </h1>
        <p className="lede">{s.lede}</p>
        <p className="note">{s.sublede}</p>
        <Install
          lang={lang}
          command="claude plugin marketplace add leobo96/96-toolkit && claude plugin install qa@96-toolkit --scope user"
        />
        <p className="note">
          {s.requires}{' '}
          <Link to="/$lang/start" params={{ lang }}>
            05 {s.start}
          </Link>
          .
        </p>
        <h2>{s.indexOfPlugins}</h2>
        <input
          className="search"
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={s.searchSkills}
          aria-label={s.searchSkills}
        />
        {q ? (
          <>
            <p className="note" aria-live="polite">
              {hits.length} {s.results}
            </p>
            <ol className="index">
              {hits.map((h: any) => (
                <li key={`${h.type}-${h.name}`}>
                  <a className="name mono" href={`${basePath()}/${lang}/${h.path}`}>
                    {h.type === 'plugin' ? h.title : h.name}
                  </a>
                  <span className="tag">
                    {h.type}
                    {h.type === 'skill' ? ` · ${h.plugin}` : ''}
                  </span>
                </li>
              ))}
            </ol>
          </>
        ) : (
          <ol className="index">
            {plugins.map((p) => (
              <PluginRow key={p.name} lang={lang} plugin={p} />
            ))}
          </ol>
        )}
        <p className="note">{s.container}</p>
        <p className="note">{s.ownerLine}</p>
        {lang === 'it' ? <p className="note">{s.dataInEnglish}</p> : null}
        <p className="note">{s.history}</p>
      </section>
    </main>
  )
}
