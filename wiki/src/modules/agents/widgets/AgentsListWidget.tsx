import { DocsPage, H2 } from '../../_shared/ui/docs/DocsPage'
import { LinkList } from '@leobo96/design-system/src/components/LinkList'
import { Typography } from '@leobo96/design-system/src/components/Typography'
import { t, type Lang } from '../../_shared/lib/i18n'
import { toolkitSidebar } from '../../_shared/lib/model'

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
      {lang === 'it' ? <Typography preset="controlLabel" as="p">{s.dataInEnglish}</Typography> : null}
      <IndexSection id="agents" title={s.allAgents}>
        <LinkList
          items={agents.map((a: any) => ({
            href: `/${lang}/agents/${a.name}/`,
            label: a.name,
            description: a.description,
            meta: a.plugin,
            titleClassName: "font-mono text-14 break-words phone:w-sidebar",
            descriptionClassName: "text-text-secondary",
            metaClassName: "font-mono text-13 text-text-secondary",
          }))}
        />
      </IndexSection>
    </DocsPage>
  )
}
