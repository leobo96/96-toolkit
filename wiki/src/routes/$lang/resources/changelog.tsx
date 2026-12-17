import { createFileRoute, notFound } from '@tanstack/react-router'
import { DocsPage } from '../../../components/docs/DocsPage'
import { FallbackNote } from '../../../components/ui'
import { loadBody } from '../../../lib/data'
import { slugify } from '../../../lib/headings'
import { isLang, t, type Lang } from '../../../lib/i18n'
import { toolkitSidebar } from '../../../lib/model'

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
          <h2 id={e.id} className="scroll-mt-header font-serif text-entryTitleCompact">{e.title}</h2>
          <div className="prose-doc" dangerouslySetInnerHTML={{ __html: e.html }} />
        </section>
      ))}
    </DocsPage>
  )
}
