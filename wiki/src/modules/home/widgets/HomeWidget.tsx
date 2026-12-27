import { Card } from '@leobo96/design-system/src/components/Card'
import { CardGrid } from '@leobo96/design-system/src/components/CardGrid'
import { Typography } from '@leobo96/design-system/src/components/Typography'
import { curated } from '../../_shared/lib/curated'
import { t, type Lang } from '../../_shared/lib/i18n'
import { basePath } from '../../_shared/data/data'
import { ContentIcon } from '../../_shared/ui/ContentIcon'
import { pluginCard } from '../../plugins/pluginCard'
import { HomeHero } from './HomeHero'

export function HomeWidget({ lang, data, pluginByName }: { lang: Lang; data: any; pluginByName: any }) {
  const s = t(lang)
  const href = (path: string) => `${basePath()}/${lang}/${path}`
  return (
    <>
      <HomeHero lang={lang} />
      <div className="flex flex-col gap-section-y py-section-y">
        <section id="jobs" aria-labelledby="jobs-title" className="flex flex-col gap-32">
          <Typography preset="sectionHeading" weight="semibold" as="h2" id="jobs-title">{s.browseByJob}</Typography>
          <CardGrid>
            {data.jobs.map(([label, plugin, skill]: [string, string, string | null]) => (
              <Card
                key={label}
                title={curated(lang, label, label)}
                href={href(skill ? `docs/plugins/${plugin}/skills/${skill}/` : `docs/plugins/${plugin}/`)}
                icon={<ContentIcon icon={data.icons.jobs[label]} />}
                meta={plugin}
              />
            ))}
          </CardGrid>
        </section>
        <section id="by-purpose" aria-labelledby="by-purpose-title" className="flex flex-col gap-40">
          <div className="flex flex-col gap-16">
            <Typography preset="sectionHeading" weight="semibold" as="h2" id="by-purpose-title">{s.pluginsByPurpose}</Typography>
            <Typography preset="body" tone="secondary">{s.sublede}</Typography>
          </div>
          {data.groups.map((g: any) => (
            <div key={g.id} className="grid gap-16 border-0 border-t border-solid border-border-subtle pt-32 lg:grid-cols-label lg:gap-32">
              <Typography preset="jobTitle" weight="semibold" as="h3">{curated(lang, g.id, g.title)}</Typography>
              <CardGrid>{g.plugins.map((name: string) => pluginCard(lang, pluginByName[name]))}</CardGrid>
            </div>
          ))}
          {lang === 'it' ? <Typography preset="body" tone="secondary" as="p">{s.dataInEnglish}</Typography> : null}
        </section>
        <a href={href('docs/')} className="inline-flex min-h-44 items-center self-start">
          <Typography preset="small" fontVariant="mono" tone="inherit" as="span">{s.readDocs}</Typography>
        </a>
      </div>
    </>
  )
}
