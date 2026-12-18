import { createFileRoute, notFound } from '@tanstack/react-router'
import { DocsPage } from '../../../components/docs/DocsPage'
import { IndexSection } from '@leobo96/design-system/src/components/IndexSection'
import { hrefFor } from '../../../components/docs/Sidebar'
import { agents } from '../../../lib/data'
import { isLang, t, type Lang } from '../../../lib/i18n'
import { toolkitSidebar } from '../../../lib/model'

export const Route = createFileRoute('/$lang/agents/')({
  loader: ({ params }) => {
    if (!isLang(params.lang)) throw notFound()
    return { lang: params.lang as Lang }
  },
  head: () => ({ meta: [{ title: 'Agents — 96 Toolkit*' }] }),
  component: AgentsIndex,
})

function AgentsIndex() {
  const { lang } = Route.useLoaderData()
  const s = t(lang)
  return (
    <DocsPage
      lang={lang}
      sidebar={toolkitSidebar()}
      href="agents/"
      crumbs={[{ title: s.navReference }, { title: s.allAgents }]}
      type={s.typeReference}
      where={[[s.whereLabelSection, s.navReference], [s.whereLabelType, s.typeReference]]}
      title={s.allAgents}
      tracked={false}
      headings={[]}
    >
      {lang === 'it' ? <p className="font-mono text-13 text-text-secondary">{s.dataInEnglish}</p> : null}
      <IndexSection id="agents" title={s.allAgents}>
        <ul>
          {agents.map((a: any) => (
            <li key={a.name}>
              <a href={hrefFor(lang, `agents/${a.name}/`)} className="flex min-h-44 flex-col gap-4 border-b border-border-subtle py-12 text-text-primary no-underline phone:flex-row phone:items-baseline phone:gap-16">
                <span className="shrink-0 font-mono text-14 break-words phone:w-sidebar">{a.name}</span>
                <span className="flex-1 text-text-secondary">{a.description}</span>
                <span className="shrink-0 font-mono text-13 text-text-secondary">{a.plugin}</span>
              </a>
            </li>
          ))}
        </ul>
      </IndexSection>
    </DocsPage>
  )
}
