import { DocsPageLayout } from '@leobo96/design-system/src/components/DocsPageLayout/DocsPageLayout'
import { Prose } from '@leobo96/design-system/src/components/Prose/Prose'
import { FallbackNote } from '@leobo96/design-system/src/components/FallbackNote'
import { Typography } from '@leobo96/design-system/src/components/Typography'
import { basePath } from '../../_shared/data/data'
import { t, type Lang } from '../../_shared/lib/i18n'
import { sanitizeHtml } from '../../_shared/lib/sanitize'
import { prevNext } from '../../_shared/lib/sidebar.js'

export function ChangelogWidget({ lang, changelog, s }: { lang: Lang; changelog: any[]; s: ReturnType<typeof t> }) {
  const taken = new Set<string>()
  const entries = changelog.map((e) => ({ ...e, id: slugify(e.title, taken) }))
  return (
    <DocsPageLayout
      lang={lang}
      t={t}
      basePath={basePath}
      prevNext={prevNext}
      sidebar={{ groups: [] }}
      href="resources/changelog/"
      crumbs={[{ title: s.navResources }, { title: s.changelog }]}
      type={s.typeChangelog}
      where={[[s.whereLabelSection, s.navResources], [s.whereLabelType, s.typeChangelog]]}
      title={s.changelog}
      tracked={false}
      edit="CHANGELOG.md"
      headings={entries.map((e: any) => ({ id: e.id, title: e.title }))}
    >
      {lang === 'it' ? <FallbackNote text={s.fallback} /> : null}
      {entries.map((e: any) => (
        <section key={e.id} className="flex flex-col gap-12">
          <Typography preset="entryTitleCompact" as="h2" id={e.id}>
            {e.title}
          </Typography>
          <Prose dangerouslySetInnerHTML={{ __html: sanitizeHtml(e.html) }} />
        </section>
      ))}
    </DocsPageLayout>
  )
}

function slugify(title: string, taken: Set<string>): string {
  let id = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/, '')
  let n = 2
  while (taken.has(id)) id = `${id}-${n++}`
  taken.add(id)
  return id
}
