import { DocsPageLayout } from '@leobo96/design-system/src/layout/DocsPageLayout/DocsPageLayout'
import { FallbackNote } from '@leobo96/design-system/src/components/FallbackNote'
import { InstallCommand } from '@leobo96/design-system/src/components/InstallCommand'
import { Typography } from '@leobo96/design-system/src/components/Typography'
import { basePath } from '../../_shared/data/data'
import { t, type Lang } from '../../_shared/lib/i18n'
import { MARKETPLACE_COMMAND, installCommand, pluginSidebar } from '../../_shared/lib/model'
import { prevNext } from '../../_shared/lib/sidebar.js'

export function GetStartedWidget({
  lang,
  p,
  skill,
  s,
}: {
  lang: Lang
  p: any
  skill: any
  s: ReturnType<typeof t>
}) {
  return (
    <DocsPageLayout
      lang={lang}
      sidebar={pluginSidebar(p)}
      href={`plugins/${p.name}/get-started/`}
      crumbs={[
        { title: s.navPlugins, href: 'plugins/' },
        { title: p.displayName, href: `plugins/${p.name}/` },
        { title: s.typeGetStarted },
      ]}
      type={s.typeGetStarted}
      where={[
        [s.whereLabelPlugin, `${p.name}@96-toolkit`],
        [s.whereLabelType, s.typeGetStarted],
      ]}
      title={`${s.typeGetStarted}: ${p.displayName}`}
      tracked={false}
      edit=".claude-plugin/marketplace.json"
      editBase="https://github.com/leobo96/96-toolkit/edit/main/"
      t={t}
      basePath={basePath}
      prevNext={prevNext}
      headings={[{ id: 'install', title: s.install }, { id: 'first', title: s.startHereCard }]}
    >
      {lang === 'it' ? <FallbackNote text={s.fallback} /> : null}
      <section className="flex flex-col gap-16">
        <Typography preset="sectionHeading" weight="semibold" as="h2" id="install">{s.install}</Typography>
        {p.ownerOnly ? (
          <Typography preset="body" tone="secondary" as="p">{s.noInstallOwner}</Typography>
        ) : (
          <>
            <InstallCommand command={MARKETPLACE_COMMAND} />
            <InstallCommand command={installCommand(p.name)} />
          </>
        )}
      </section>
      <section className="flex flex-col gap-16">
        <Typography preset="sectionHeading" weight="semibold" as="h2" id="first">{s.startHereCard}</Typography>
        <a
          href={`${basePath()}/${lang}/plugins/${p.name}/skills/${skill.name}/`}
          className="flex flex-col gap-8 border border-border-subtle bg-surface-card p-16 text-text-primary no-underline"
        >
          <Typography preset="body" weight="semibold" as="span">{skill.name}</Typography>
          <Typography preset="body" tone="secondary" as="span">{skill.description}</Typography>
        </a>
      </section>
    </DocsPageLayout>
  )
}
