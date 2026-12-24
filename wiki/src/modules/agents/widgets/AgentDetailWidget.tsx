import { DocsPageLayout } from '@leobo96/design-system/src/layout/DocsPageLayout/DocsPageLayout'
import { Typography } from '@leobo96/design-system/src/components/Typography'
import { basePath } from '../../_shared/data/data'
import { t, type Lang } from '../../_shared/lib/i18n'
import { docsSidebar } from '../../_shared/lib/model'
import { prevNext } from '../../_shared/lib/sidebar.js'

export function AgentDetailWidget({ lang, agent, soulHtml, plugin, s }: { lang: Lang; agent: any; soulHtml: any[]; plugin: any; s: ReturnType<typeof t> }) {
  const reports = agent.reportsTo === agent.name ? `${agent.reportsTo} ${s.orchestrator}` : agent.reportsTo || s.notDeclared
  const htmlBySoul = Object.fromEntries(soulHtml.map((x: any) => [x.name, x.html]))
  const headings = [
    { id: 'role', title: s.agentRole },
    { id: 'contract', title: s.contractTitle },
    { id: 'preloaded', title: s.preloaded },
    ...(agent.souls.length ? [{ id: 'souls', title: s.soul }] : []),
  ]

  return (
    <DocsPageLayout
      lang={lang}
      sidebar={docsSidebar(plugin)}
      href={`docs/agents/${agent.name}/`}
      crumbs={[
        { title: s.navPlugins, href: 'docs/plugins/' },
        { title: plugin.displayName, href: `docs/plugins/${agent.plugin}/` },
        { title: s.groupAgents },
        { title: agent.name },
      ]}
      type={s.typeReference}
      where={[[s.whereLabelPlugin, agent.plugin], [s.whereLabelSection, s.groupAgents], [s.whereLabelType, s.typeReference]]}
      title={agent.name}
      mono
      updated={agent.updated}
      edit={agent.edit}
      editBase="https://github.com/leobo96/96-toolkit/edit/main/"
      t={t}
      basePath={basePath}
      prevNext={prevNext}
      headings={headings}
    >
      <section className="flex flex-col gap-24">
        <Typography preset="jobTitle" weight="semibold" as="h2" id="role">{s.agentRole}</Typography>
        <Typography preset="body" tone="secondary">{agent.description}</Typography>
      </section>
      <section className="flex flex-col gap-24">
        <Typography preset="jobTitle" weight="semibold" as="h2" id="contract">{s.contractTitle}</Typography>
        <dl className="grid grid-cols-halves gap-x-16 gap-y-8 font-mono text-regular">
          <dt><Typography preset="small" fontVariant="mono" tone="secondary" as="span">{s.reportsTo}</Typography></dt>
          <dd>{reports}</dd>
          <dt><Typography preset="small" fontVariant="mono" tone="secondary" as="span">{s.canSpawn}</Typography></dt>
          <dd>{agent.canSpawn ? s.yes : s.no}</dd>
          <dt><Typography preset="small" fontVariant="mono" tone="secondary" as="span">{s.pair}</Typography></dt>
          <dd>{agent.pair ? <a href={`${basePath()}/${lang}/docs/agents/${agent.pair}/`}>{agent.pair}</a> : s.noPair}</dd>
        </dl>
      </section>
      <section className="flex flex-col gap-24">
        <Typography preset="jobTitle" weight="semibold" as="h2" id="preloaded">{s.preloaded}</Typography>
        <ul className="flex flex-col">
          {agent.preloaded.map((x: any) => (
            <li key={x.name}>
              {x.plugin ? (
                <a className="flex min-h-44 items-center justify-between gap-16 border-b border-border-subtle no-underline hover:text-accent-text-small" href={`${basePath()}/${lang}/docs/plugins/${x.plugin}/skills/${x.name}/`}>
                  <Typography preset="body" weight="semibold" as="span">{x.name}</Typography>
                  <Typography preset="small" fontVariant="mono" tone="secondary" as="span">{x.plugin}</Typography>
                </a>
              ) : (
                <Typography preset="body" weight="semibold" as="span">{x.name}</Typography>
              )}
            </li>
          ))}
        </ul>
      </section>
      {agent.souls.length ? (
        <section className="flex flex-col gap-24">
          <Typography preset="jobTitle" weight="semibold" as="h2" id="souls">{s.soul}</Typography>
          {agent.souls.map((soul: any) => (
            <div key={soul.name} className="flex flex-col gap-12">
              <Typography preset="body" fontVariant="mono" weight="semibold" as="h3">{soul.name}</Typography>
              <Typography preset="small" fontVariant="mono" tone="secondary" as="p">
                {soul.description} · {s.source} <code>{soul.source}</code>
              </Typography>
              <div className="prose-nested">
                <div className="prose-doc" dangerouslySetInnerHTML={{ __html: htmlBySoul[soul.name] || '' }} />
              </div>
            </div>
          ))}
        </section>
      ) : null}
    </DocsPageLayout>
  )
}
