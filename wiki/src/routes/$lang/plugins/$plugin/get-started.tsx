import { createFileRoute, notFound } from '@tanstack/react-router'
import { DocsPage, H2 } from '../../../../components/docs/DocsPage'
import { hrefFor } from '../../../../components/docs/Sidebar'
import { FallbackNote, Install } from '../../../../components/ui'
import { pluginByName, skillByName } from '../../../../lib/data'
import { isLang, t, type Lang } from '../../../../lib/i18n'
import { MARKETPLACE_COMMAND, installCommand, pluginSidebar } from '../../../../lib/model'

export const Route = createFileRoute('/$lang/plugins/$plugin/get-started')({
  loader: ({ params }) => {
    if (!isLang(params.lang)) throw notFound()
    const plugin = pluginByName[params.plugin]
    if (!plugin || !plugin.sections.startHere) throw notFound()
    return { lang: params.lang as Lang, plugin, skill: skillByName[plugin.sections.startHere] }
  },
  head: ({ loaderData }: any) => ({ meta: [{ title: `Get started: ${loaderData?.plugin?.displayName ?? ''} — 96 Toolkit*` }] }),
  component: GetStartedPage,
})

function GetStartedPage() {
  const { lang, plugin: p, skill }: any = Route.useLoaderData()
  const s = t(lang)
  return (
    <DocsPage
      lang={lang}
      sidebar={pluginSidebar(p)}
      href={`plugins/${p.name}/get-started/`}
      crumbs={[{ title: s.navPlugins, href: 'plugins/' }, { title: p.displayName, href: `plugins/${p.name}/` }, { title: s.typeGetStarted }]}
      type={s.typeGetStarted}
      where={[[s.whereLabelPlugin, `${p.name}@96-toolkit`], [s.whereLabelType, s.typeGetStarted]]}
      title={`${s.typeGetStarted}: ${p.displayName}`}
      tracked={false}
      edit=".claude-plugin/marketplace.json"
      headings={[{ id: 'install', title: s.install }, { id: 'first', title: s.startHereCard }]}
    >
      <FallbackNote lang={lang} />
      <section className="flex flex-col gap-16">
        <H2 id="install">{s.install}</H2>
        {p.ownerOnly ? (
          <p className="text-text-secondary">{s.noInstallOwner}</p>
        ) : (
          <>
            <Install lang={lang} command={MARKETPLACE_COMMAND} />
            <Install lang={lang} command={installCommand(p.name)} />
          </>
        )}
      </section>
      <section className="flex flex-col gap-16">
        <H2 id="first">{s.startHereCard}</H2>
        <a
          href={hrefFor(lang, `plugins/${p.name}/skills/${skill.name}/`)}
          className="flex flex-col gap-8 border border-border-subtle bg-surface-card p-16 text-text-primary no-underline"
        >
          <span className="font-mono text-16">{skill.name}</span>
          <span className="text-text-secondary">{skill.description}</span>
        </a>
      </section>
    </DocsPage>
  )
}
