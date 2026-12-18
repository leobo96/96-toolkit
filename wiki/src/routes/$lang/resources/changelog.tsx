import { createFileRoute, notFound } from '@tanstack/react-router'
import { DocsPage } from '../../../features/docs/components/DocsPage'
import { FallbackNote } from '../../../shared/ui/ui'
import { Typography } from '@leobo96/design-system/src/components/Typography'
import { loadBody } from '../../../shared/data/data'
import { slugify } from '../../../shared/lib/headings'
import { isLang, t, type Lang } from '../../../shared/lib/i18n'
import { toolkitSidebar } from '../../../shared/lib/model'

export const Route = createFileRoute('/$lang/resources/changelog')({
  loader: async ({ params }) => {
    if (!isLang(params.lang)) throw notFound()
    return { lang: params.lang as Lang, changelog: ((await loadBody('page--changelog'))?.entries || []) as Array<{ title: string; html: string }> }
  },
  head: ({ loaderData }: any) => ({ meta: [{ title: `${t(loaderData?.lang ?? 'en').changelog} — 96 Toolkit*` }] }),
  component: Page,
})

function Page() {
  const { lang, changelog } = Route.useLoaderData()
  const s = t(lang)
  const taken = new Set<string>()
  const entries = changelog.map((e) => ({ ...e, id: slugify(e.title, taken) }))
  return (
    <DocsPage
      lang={lang}
      sidebar={toolkitSidebar()}
      href="resources/changelog/"
      crumbs={[{ title: s.navResources }, { title: s.changelog }]}
      type={s.typeChangelog}
      where={[[s.whereLabelSection, s.navResources], [s.whereLabelType, s.typeChangelog]]}
      title={s.changelog}
      tracked={false}
      edit="CHANGELOG.md"
      headings={entries.map((e) => ({ id: e.id, title: e.title }))}
    >
      <FallbackNote lang={lang} />
      {entries.map((e) => (
        <section key={e.id} className="flex flex-col gap-12">
          <Typography preset="entryTitleCompact" as="h2" id={e.id}>
            {e.title}
          </Typography>
          <div className="prose-doc" dangerouslySetInnerHTML={{ __html: e.html }} />
        </section>
      ))}
    </DocsPage>
  )
}
