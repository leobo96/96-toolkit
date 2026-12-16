import { Link, createFileRoute, notFound } from '@tanstack/react-router'
import { FallbackNote, Install, Margin, PaidMark, SkillRow } from '../../../../components/ui'
import { agents, basePath, data as wikiData, pluginByName, plugins, skillByName } from '../../../../lib/data'
import { isLang, t, type Lang } from '../../../../lib/i18n'

export const Route = createFileRoute('/$lang/plugins/$plugin/')({
  loader: ({ params }) => {
    if (!isLang(params.lang)) throw notFound()
    const plugin = pluginByName[params.plugin]
    if (!plugin) {
      // Old leo-* plugin ids get a static redirect page (Pages has no
      // server redirects); the map is generated into the loader data.
      const renames: Record<string, string> = wikiData.oldPluginRenames || {}
      const target = renames[params.plugin]
      if (!target) throw notFound()
      return { lang: params.lang as Lang, redirectTo: target }
    }
    return { lang: params.lang as Lang, plugin }
  },
  head: ({ loaderData }: any) => ({
    meta: [
      {
        title: loaderData?.plugin
          ? `${loaderData.plugin.displayName} — 96 Toolkit*`
          : '96 Toolkit*',
      },
      ...(loaderData?.redirectTo
        ? [
            {
              httpEquiv: 'refresh',
              content: `0; url=${basePath()}/${loaderData.lang}/plugins/${loaderData.redirectTo}/`,
            },
          ]
        : []),
    ],
  }),
  component: PluginPage,
})

function PluginPage() {
  const data: any = Route.useLoaderData()
  const lang: Lang = data.lang
  const s = t(lang)
  if (data.redirectTo) {
    const href = `${basePath()}/${lang}/plugins/${data.redirectTo}/`
    return (
      <main className="page">
        <Margin />
        <section>
          <p className="note">
            {s.redirecting} <a href={href}>{data.redirectTo}@96-toolkit</a>
          </p>
        </section>
      </main>
    )
  }
  const p = data.plugin
  const ownSkills = p.skills.map((n: string) => skillByName[n]).filter(Boolean)
  const relatedAgents = agents.filter((a) =>
    a.preloaded.some((x: any) => x.plugin === p.name),
  )
  return (
    <main className="page">
      <Margin>
        <div>
          {s.index} <span className="k">{p.n} / {plugins.length}</span>
        </div>
        <div>
          {s.version} <span className="k">{p.version}</span>
        </div>
        <div>
          {s.license} <span className="k">MIT</span>
        </div>
        <div>
          kind <span className="k">{p.ownerOnly ? 'owner' : p.kind}</span>
        </div>
        <div>
          {s.source} <span className="k">{p.source}</span>
        </div>
        <br />
        <div>
          <Link to="/$lang/plugins" params={{ lang }}>
            {s.backToPlugins}
          </Link>
        </div>
      </Margin>
      <section>
        <p className="crumb">
          01 {s.plugins} / {p.n}
        </p>
        <h1>
          {p.displayName}
          <PaidMark paid={p.paid} />
        </h1>
        <p className="note">
          <code>{p.name}@96-toolkit</code> · {p.ownerOnly ? 'owner' : p.kind} ·{' '}
          {p.skillCount} {s.skills.toLowerCase()}
        </p>
        <FallbackNote lang={lang} />
        <p className="lede">{p.description}</p>
        {p.note ? <p>{p.note}</p> : null}
        {p.merged ? <p className="note">{p.merged}</p> : null}
        {p.ownerOnly ? (
          <p className="note">
            {s.ownerOnlyNote} ({p.ownerPieceCount} {s.ownerPieces}.)
          </p>
        ) : (
          <Install
            lang={lang}
            command={`claude plugin install ${p.name}@96-toolkit --scope user`}
          />
        )}
        {p.name === 'guard' ? (
          <>
            <h2>{s.hooks}</h2>
            <ol className="index">
              {p.hooks.map((h: string, i: number) => (
                <li key={h}>
                  <span className="n">{String(i + 1).padStart(2, '0')}</span>
                  <span className="name mono">{h}</span>
                </li>
              ))}
            </ol>
            <p className="note">
              + {p.gritCount} {s.gritRules} (<code>plugins/guard/biome-plugins</code>).
            </p>
          </>
        ) : null}
        {p.name === 'souls' ? (
          <>
            <p className="note">{s.soulsNote}</p>
            <h2>{s.agentsInSouls}</h2>
            <ol className="index">
              {agents.map((a, i) => (
                <li key={a.name}>
                  <span className="n">{String(i + 1).padStart(2, '0')}</span>
                  <Link
                    className="name mono"
                    to="/$lang/agents/$agent"
                    params={{ lang, agent: a.name }}
                  >
                    {a.name}
                  </Link>
                  <span className="desc keep">{a.description}</span>
                </li>
              ))}
            </ol>
          </>
        ) : ownSkills.length ? (
          <>
            <h2>{s.skillsInPlugin}</h2>
            <ol className="index">
              {ownSkills.map((sk: any, i: number) => (
                <SkillRow
                  key={sk.name}
                  lang={lang}
                  skill={sk}
                  n={String(i + 1).padStart(2, '0')}
                />
              ))}
            </ol>
          </>
        ) : p.name !== 'guard' ? (
          <p className="note">{s.noSkills}</p>
        ) : null}
        {relatedAgents.length && p.name !== 'souls' ? (
          <p className="note">
            {s.agent}:{' '}
            {relatedAgents.map((a, i) => (
              <span key={a.name}>
                {i ? ' · ' : ''}
                <Link to="/$lang/agents/$agent" params={{ lang, agent: a.name }}>
                  {a.name}
                </Link>
              </span>
            ))}
          </p>
        ) : null}
        {p.name === 'visual' ? (
          <p className="note">
            <Link
              to="/$lang/concepts/$concept"
              params={{ lang, concept: 'visual-design' }}
            >
              04 {s.concepts} / Visual design
            </Link>
          </p>
        ) : null}
      </section>
    </main>
  )
}
