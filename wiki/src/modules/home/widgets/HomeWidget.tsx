import { Ast } from '../../_shared/ui/ui'
import { GroupedLinkList } from '@leobo96/design-system/src/components/GroupedLinkList'
import { Typography } from '@leobo96/design-system/src/components/Typography'
import { InstallCommand } from '@leobo96/design-system/src/components/InstallCommand'
import { FallbackNote } from '@leobo96/design-system/src/components/FallbackNote'
import { curated } from '../../_shared/lib/curated'
import { t, type Lang } from '../../_shared/lib/i18n'
import { MARKETPLACE_COMMAND, installCommand } from '../../_shared/lib/model'
import { basePath } from '../../_shared/data/data'

const hrefFor = (lang: Lang, href: string) => `${basePath()}/${lang}/${href}`

export function HomeWidget({ lang, data, pluginByName }: { lang: Lang; data: any; pluginByName: any }) {
  const s = t(lang)
  const paths: Array<[string, string, string]> = [
    [s.start, s.pathStart, 'start/'],
    [s.browseByJob, s.pathJobsSub, '#jobs'],
    [s.navPlugins, s.pathPlugins, 'plugins/'],
  ]
  return (
    <div className="mx-auto flex max-w-page flex-col gap-48 px-16 py-48">
      <header className="flex max-w-measure flex-col gap-16">
        <Typography preset="sectionHeading" weight="semibold" as="h1" id="page-title" tabIndex={-1}>
          96 Toolkit<Ast />
        </Typography>
        <Typography preset="body" tone="secondary">{s.lede}</Typography>
        <Typography preset="body" tone="secondary">{s.sublede}</Typography>
        <InstallCommand command={`${MARKETPLACE_COMMAND} && ${installCommand('qa')}`} />
        {lang === 'it' ? <FallbackNote text={s.fallback} /> : null}
      </header>
      <section aria-labelledby="start-here" className="flex flex-col gap-16 scroll-mt-header">
        <Typography preset="small" fontVariant="mono" uppercase spaced tone="secondary" weight="normal" as="h2" id="start-here">{s.homeStartHere}</Typography>
        <ul className="flex max-w-measure flex-col">
          {paths.map(([title, sub, href]) => (
            <li key={href}>
              <a
                href={href.startsWith('#') ? href : hrefFor(lang, href)}
                className="flex min-h-44 items-baseline justify-between gap-16 border-b border-border-subtle py-12 text-text-primary no-underline"
              >
                <Typography preset="body" weight="semibold" as="span">{title}</Typography>
                <span className="shrink-0">
                  <Typography preset="small" fontVariant="mono" tone="secondary" as="span">{sub}</Typography>
                </span>
              </a>
            </li>
          ))}
        </ul>
        </section>
        <section id="jobs" aria-labelledby="jobs-title" className="flex max-w-measure flex-col gap-16 scroll-mt-header">
        <Typography preset="small" fontVariant="mono" uppercase spaced tone="secondary" weight="normal" as="h2" id="jobs-title">{s.browseByJob}</Typography>
        <ul className="flex flex-col">
          {data.jobs.map(([label, plugin, skill]: [string, string, string | null]) => (
            <li key={label}>
              <a
                href={hrefFor(lang, skill ? `plugins/${plugin}/skills/${skill}/` : `plugins/${plugin}/`)}
                className="flex min-h-44 items-baseline justify-between gap-16 border-b border-border-subtle py-12 text-text-primary no-underline"
              >
                <span>{curated(lang, label, label)}</span>
                <span className="shrink-0">
                  <Typography preset="small" fontVariant="mono" tone="secondary" as="span">
                    {skill ? plugin : `${plugin} · ${s.noGuideYet}`}
                  </Typography>
                </span>
              </a>
            </li>
          ))}
        </ul>
        </section>
        <section id="by-purpose" aria-labelledby="by-purpose-title" className="flex flex-col gap-24">
        <Typography preset="small" fontVariant="mono" uppercase spaced tone="secondary" weight="normal" as="h2" id="by-purpose-title">{s.pluginsByPurpose}</Typography>
        {data.groups.map((g: any) => (
          <div key={g.id} className="flex flex-col gap-8">
            <Typography preset="body" weight="semibold" as="h3">{curated(lang, g.id, g.title)}</Typography>
            <GroupedLinkList
              items={g.plugins.map((name: string) => ({
                href: `${basePath()}/${lang}/plugins/${name}/`,
                label: pluginByName[name].displayName,
                description: pluginByName[name].description,
                meta: pluginByName[name].ownerOnly ? `owner · ${s.listedNotOffered}` : `${pluginByName[name].skillCount} ${s.skillsCount}`,
              }))}
            />
          </div>
        ))}
        <Typography preset="body" tone="secondary" as="p">{s.ownerLine}</Typography>
        {lang === 'it' ? <Typography preset="body" tone="secondary" as="p">{s.dataInEnglish}</Typography> : null}
        <Typography preset="body" tone="secondary" as="p">{s.history}</Typography>
      </section>
    </div>
  )
}
