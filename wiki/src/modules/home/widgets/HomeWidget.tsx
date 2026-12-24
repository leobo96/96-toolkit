import { HomeHero } from './HomeHero'
import { Typography } from '@leobo96/design-system/src/components/Typography'
import { curated, pluginSummary } from '../../_shared/lib/curated'
import { t, type Lang } from '../../_shared/lib/i18n'
import { basePath } from '../../_shared/data/data'

/** "1 skill", "8 skills"; nothing for a plugin with none. */
const skillMeta = (count: number, s: ReturnType<typeof t>) =>
  count === 0 ? undefined : `${count} ${count === 1 ? s.skillCountOne : s.skillsCount}`

const hrefFor = (lang: Lang, href: string) => `${basePath()}/${lang}/${href}`

export function HomeWidget({ lang, data, pluginByName }: { lang: Lang; data: any; pluginByName: any }) {
  const s = t(lang)
  return (
    <>
      <HomeHero lang={lang} />
      <div className="mx-auto flex max-w-page flex-col gap-section-y px-32 py-section-y max-phone:px-16 tiny:px-8">
        <section id="jobs" aria-labelledby="jobs-title" className="flex flex-col gap-32 scroll-mt-header">
        <Typography preset="sectionHeading" weight="semibold" as="h2" id="jobs-title">{s.browseByJob}</Typography>
        <ul className="grid gap-x-48 lg:grid-cols-2">
          {data.jobs.map(([label, plugin, skill]: [string, string, string | null]) => (
            <li key={label}>
              <a
                href={hrefFor(lang, skill ? `docs/plugins/${plugin}/skills/${skill}/` : `docs/plugins/${plugin}/`)}
                className="flex min-h-44 items-baseline justify-between gap-16 border-b border-border-subtle py-16 text-text-primary no-underline hover:text-accent-text-small max-phone:flex-col max-phone:gap-2"
              >
                <span>{curated(lang, label, label)}</span>
                <span className="shrink-0">
                  <Typography preset="small" fontVariant="mono" tone="secondary" as="span">
                    {plugin}
                  </Typography>
                </span>
              </a>
            </li>
          ))}
        </ul>
        </section>
        <section id="by-purpose" aria-labelledby="by-purpose-title" className="flex flex-col gap-40">
        <Typography preset="sectionHeading" weight="semibold" as="h2" id="by-purpose-title">{s.pluginsByPurpose}</Typography>
        <div className="max-w-measure">
          <Typography preset="body" tone="secondary">{s.sublede}</Typography>
        </div>
        {data.groups.map((g: any) => (
          <div key={g.id} className="grid gap-x-32 gap-y-8 border-0 border-t border-solid border-border-subtle pt-32 lg:grid-cols-label">
            <Typography preset="jobTitle" weight="semibold" as="h3">{curated(lang, g.id, g.title)}</Typography>
            <ul className="m-0 grid list-none content-start gap-x-32 p-0 md:grid-cols-2">
              {g.plugins.map((name: string) => {
                const plugin = pluginByName[name]
                const meta = plugin.ownerOnly ? s.ownerShort : skillMeta(plugin.skillCount, s)
                return (
                  <li key={name}>
                    <a href={hrefFor(lang, `docs/plugins/${name}/`)} className="flex min-h-44 flex-col gap-4 py-12 text-text-primary no-underline hover:text-accent-text-small">
                      <span className="flex min-h-24 items-baseline justify-between gap-12">
                        <Typography preset="regular" fontVariant="mono" weight="semibold" tone="inherit" as="span">{plugin.displayName}</Typography>
                        {meta ? (
                          <span className="flex shrink-0">
                            <Typography preset="small" fontVariant="mono" tone="secondary" as="span">{meta}</Typography>
                          </span>
                        ) : null}
                      </span>
                      <Typography preset="body" tone="secondary" as="span">{pluginSummary(lang, name, plugin.description)}</Typography>
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
        {lang === 'it' ? <Typography preset="body" tone="secondary" as="p">{s.dataInEnglish}</Typography> : null}
      </section>
        <section aria-labelledby="docs-title" className="flex flex-col items-start gap-24 border-0 border-t border-solid border-border-subtle pt-section-y">
          <Typography preset="sectionHeading" weight="semibold" as="h2" id="docs-title">{s.docsTitle}</Typography>
          <div className="max-w-measure">
            <Typography preset="body" tone="secondary" as="p">{s.docsLede}</Typography>
          </div>
          <a href={hrefFor(lang, 'docs/')} className="inline-flex min-h-44 items-center">
            <Typography preset="small" fontVariant="mono" tone="inherit" as="span">{s.readDocs}</Typography>
          </a>
        </section>
      </div>
    </>
  )
}
