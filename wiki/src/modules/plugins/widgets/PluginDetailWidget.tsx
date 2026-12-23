import { DocsPageLayout } from '@leobo96/design-system/src/layout/DocsPageLayout/DocsPageLayout'
import { GroupedLinkList } from '@leobo96/design-system/src/components/GroupedLinkList'
import { InstallCommand } from '@leobo96/design-system/src/components/InstallCommand'
import { FallbackNote } from '@leobo96/design-system/src/components/FallbackNote'
import { Icon } from '@leobo96/design-system/src/components/Icon'
import { Typography } from '@leobo96/design-system/src/components/Typography'
import { basePath } from '../../_shared/data/data'
import { t, type Lang } from '../../_shared/lib/i18n'
import { pluginSidebar, installCommand } from '../../_shared/lib/model'
import { prevNext } from '../../_shared/lib/sidebar.js'

export function PluginDetailWidget({ lang, p, s }: { lang: Lang; p: any; s: ReturnType<typeof t> }) {
  const sec = p.sections
  const contents: Array<[string, string, number | null]> = []
  if (sec.startHere) contents.push([s.groupGetStarted, `plugins/${p.name}/get-started/`, null])
  if (sec.guides.length) contents.push([s.groupGuides, `plugins/${p.name}/skills/${sec.guides[0]}/`, sec.guides.length])
  if (sec.concepts.length) contents.push([s.groupConcepts, `concepts/${sec.concepts[0]}/`, sec.concepts.length])
  if (sec.reference.length) contents.push([s.groupReference, `plugins/${p.name}/skills/${[...sec.reference].sort()[0]}/`, sec.reference.length])
  if (sec.agents.length) contents.push([s.groupAgents, `agents/${sec.agents[0]}/`, sec.agents.length])
  const headings = [
    { id: 'install', title: s.install },
    { id: 'purpose', title: s.purpose },
    ...(contents.length ? [{ id: 'contents', title: s.contentsTitle }] : []),
    ...(p.name === 'guard' ? [{ id: 'hooks', title: s.hooks }] : []),
  ]
  return (
    <DocsPageLayout
      lang={lang}
      sidebar={pluginSidebar(p)}
      href={`plugins/${p.name}/`}
      crumbs={[{ title: s.navPlugins, href: 'plugins/' }, { title: p.displayName }]}
      type={s.typeOverview}
      where={[[s.whereLabelPlugin, `${p.name}@96-toolkit`], [s.whereLabelType, p.ownerOnly ? 'owner' : p.kind]]}
      title={p.displayName}
      updated={null}
      edit=".claude-plugin/marketplace.json"
      editBase="https://github.com/leobo96/96-toolkit/edit/main/"
      tracked={false}
      t={t}
      basePath={basePath}
      prevNext={prevNext}
      headings={headings}
    >
      {lang === 'it' ? <FallbackNote text={s.fallback} /> : null}
      <section className="flex flex-col gap-16">
        <Typography preset="sectionHeading" as="h2" id="install">{s.install}</Typography>
        {p.ownerOnly ? (
          <Typography preset="body" as="p">{s.noInstallOwner} ({p.ownerPieceCount} {s.ownerPieces}.)</Typography>
        ) : (
          <InstallCommand command={installCommand(p.name)} />
        )}
      </section>
      <section className="flex flex-col gap-16">
        <Typography preset="sectionHeading" as="h2" id="purpose">{s.purpose}</Typography>
        <Typography preset="body" as="p">
          {p.icon ? (
            <span className="flex items-center gap-1">
              <Icon id={p.icon} />
              <span>{p.description}</span>
            </span>
          ) : (
            p.description
          )}
        </Typography>
        {p.note ? <p>{p.note}</p> : null}
        <Typography preset="small" as="p">
          {p.skillCount} {s.skillsCount} · {sec.agents.length} {s.groupAgents.toLowerCase()} · {s.version} {p.version}
        </Typography>
      </section>
      {contents.length ? (
        <section className="flex flex-col gap-16">
          <Typography preset="sectionHeading" as="h2" id="contents">{s.contentsTitle}</Typography>
          <GroupedLinkList
            items={contents.map(([label, href, n]) => ({
              href: `${basePath()}/${lang}/${href}`,
              label: label,
              meta: n,
              titleClassName: "font-mono text-small text-text-secondary",
              metaClassName: "font-mono text-small text-text-secondary",
            }))}
          />
        </section>
      ) : null}
      {p.name === 'guard' ? (
        <section className="flex flex-col gap-16">
          <Typography preset="sectionHeading" as="h2" id="hooks">{s.hooks}</Typography>
          <ul className="flex flex-col font-mono text-regular">
            {p.hooks.map((h: string) => (
              <li key={h} className="border-b border-border-subtle py-8">{h}</li>
            ))}
          </ul>
          <Typography preset="small" as="p">
            + {p.oxCount} {s.oxlintRules} (<code>plugins/guard/oxlint-plugins</code>).
          </Typography>
        </section>
      ) : null}
    </DocsPageLayout>
  )
}
