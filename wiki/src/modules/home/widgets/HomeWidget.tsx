import { Ast } from '../../_shared/ui/ui'
import { Typography } from '@leobo96/design-system/src/components/Typography'
import { LinkRow } from '@leobo96/design-system/src/components/LinkRow'
import { InstallCommand } from '@leobo96/design-system/src/components/InstallCommand'
import { FallbackNote } from '@leobo96/design-system/src/components/FallbackNote'
import { hrefFor } from '../../_shared/ui/docs/Sidebar'
import { curated } from '../../_shared/lib/curated'
import { t, type Lang } from '../../_shared/lib/i18n'
import { MARKETPLACE_COMMAND, installCommand } from '../../_shared/lib/model'
import { basePath } from '../../_shared/data/data'

export function HomeWidget({ lang, data, pluginByName }: { lang: Lang; data: any; pluginByName: any }) {
  const s = t(lang)
  const paths: Array<[string, string, string]> = [
    [s.start, s.pathStart, 'start/'],
    [s.browseByJob, '', '#jobs'],
    [s.navPlugins, s.pathPlugins, 'plugins/'],
  ]
  return (
    <div className="mx-auto flex max-w-page flex-col gap-48 px-16 py-48">
      <header className="flex max-w-measure flex-col gap-16">
        <Typography preset="sectionHeading" as="h1" id="page-title" tabIndex={-1}>
          96 Toolkit<Ast />
        </Typography>
        <Typography preset="intro">{s.lede}</Typography>
        <Typography preset="intro">{s.sublede}</Typography>
        <InstallCommand command={`${MARKETPLACE_COMMAND} && ${installCommand('qa')}`} />
        {lang === 'it' ? <FallbackNote text={s.fallback} /> : null}
      </header>
      <section aria-labelledby="start-here" className="flex flex-col gap-16 scroll-mt-header">
        <Typography preset="metaLabel" as="h2" id="start-here">{s.homeStartHere}</Typography>
        <ul className="grid grid-cols-thirds gap-16">
          {paths.map(([title, sub, href]) => (
            <li key={href}>
              <a
                href={href.startsWith('#') ? href : hrefFor(lang, href)}
                className="flex min-h-44 flex-col gap-4 border border-border-subtle bg-surface-card p-16 text-text-primary no-underline"
              >
                <Typography preset="entryTitleCompact" as="span">{title}</Typography>
                {sub ? <Typography preset="intro" as="span">{sub}</Typography> : null}
              </a>
            </li>
          ))}
        </ul>
      </section>
      <section id="jobs" aria-labelledby="jobs-title" className="flex max-w-measure flex-col gap-16 scroll-mt-header">
        <Typography preset="metaLabel" as="h2" id="jobs-title">{s.browseByJob}</Typography>
        <ul className="flex flex-col">
          {data.jobs.map(([label, plugin, skill]: [string, string, string | null]) => (
            <li key={label}>
              <a
                href={hrefFor(lang, skill ? `plugins/${plugin}/skills/${skill}/` : `plugins/${plugin}/`)}
                className="flex min-h-44 items-baseline justify-between gap-16 border-b border-border-subtle py-12 text-text-primary no-underline"
              >
                <span>{curated(lang, label, label)}</span>
                <span className="shrink-0">
                  <Typography preset="controlLabel" as="span">
                    {skill ? plugin : `${plugin} · ${s.noGuideYet}`}
                  </Typography>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>
      <section id="by-purpose" aria-labelledby="by-purpose-title" className="flex flex-col gap-24">
        <Typography preset="metaLabel" as="h2" id="by-purpose-title">{s.pluginsByPurpose}</Typography>
        {data.groups.map((g: any) => (
          <div key={g.id} className="flex flex-col gap-8">
            <Typography preset="entryTitleCompact" as="h3">{curated(lang, g.id, g.title)}</Typography>
            <ul>
              {g.plugins.map((name: string) => (
                <li key={name}>
                  <LinkRow
                    href={`${basePath()}/${lang}/plugins/${name}/`}
                    title={pluginByName[name].displayName}
                    description={pluginByName[name].description}
                    meta={pluginByName[name].ownerOnly ? `owner · ${s.listedNotOffered}` : `${pluginByName[name].skillCount} ${s.skillsCount}`}
                    titlePreset="entryTitleCompact"
                    titleClassName="phone:w-sidebar"
                    descriptionClassName="text-text-secondary"
                    metaClassName="font-mono text-13 text-text-secondary"
                  />
                </li>
              ))}
            </ul>
          </div>
        ))}
        <Typography preset="intro" as="p">{s.ownerLine}</Typography>
        {lang === 'it' ? <Typography preset="intro" as="p">{s.dataInEnglish}</Typography> : null}
        <Typography preset="intro" as="p">{s.history}</Typography>
      </section>
    </div>
  )
}
