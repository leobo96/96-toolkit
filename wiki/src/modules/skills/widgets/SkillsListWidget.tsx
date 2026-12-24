import { useState } from 'react'
import { DocsPageLayout } from '@leobo96/design-system/src/layout/DocsPageLayout/DocsPageLayout'
import { GroupedLinkList } from '@leobo96/design-system/src/components/GroupedLinkList'
import { basePath } from '../../_shared/data/data'
import { Typography } from '@leobo96/design-system/src/components/Typography'
import { t, type Lang } from '../../_shared/lib/i18n'
import { docsSidebar } from '../../_shared/lib/model'
import { searchEntries } from '../../_shared/lib/search.js'
import { prevNext } from '../../_shared/lib/sidebar.js'

export function SkillsListWidget({ lang, entries, plugins, counts }: { lang: Lang; entries: any[]; plugins: any[]; counts: any }) {
  const s = t(lang)
  const [q, setQ] = useState('')
  const shown = q.trim() ? searchEntries(entries, q, entries.length) : entries
  const withSkills = plugins.filter((p: any) => shown.some((e: any) => e.plugin === p.name))

  return (
    <DocsPageLayout
      lang={lang}
      sidebar={docsSidebar()}
      href="docs/skills/"
      crumbs={[{ title: s.navReference }, { title: s.allSkills }]}
      type={s.typeReference}
      where={[[s.whereLabelSection, s.navReference], [s.whereLabelType, s.typeReference]]}
      title={s.allSkills}
      tracked={false}
      t={t}
      basePath={basePath}
      prevNext={prevNext}
      headings={plugins.filter((p: any) => p.skillCount > 0).map((p: any) => ({ id: p.name, title: p.displayName }))}
    >
      <Typography preset="small" fontVariant="mono" tone="secondary" as="p">{counts?.publicSkills ?? ''} {s.publicSkills}</Typography>
      {lang === 'it' ? <Typography preset="small" fontVariant="mono" tone="secondary" as="p">{s.dataInEnglish}</Typography> : null}
      <label className="flex flex-col gap-8">
        <span>
          <Typography preset="small" fontVariant="mono" tone="secondary" as="span">{s.filterSkills}</Typography>
        </span>
        <input
          type="search"
          value={q}
          onChange={(e: any) => setQ(e.target.value)}
          placeholder={s.searchSkills}
          className="min-h-44 w-full max-w-measure rounded-8 border border-border-subtle bg-surface-page px-12 font-mono text-body text-text-primary"
        />
      </label>
      <Typography preset="small" fontVariant="mono" tone="secondary" as="p" aria-live="polite">
        {shown.length} {s.results}
      </Typography>
      {shown.length === 0 ? <Typography preset="body" tone="secondary" as="p">{s.noMatches}</Typography> : null}
      <GroupedLinkList
        variant="stacked"
        groups={withSkills.map((p: any) => ({
          id: p.name,
          title: p.displayName,
          items: shown
            .filter((e: any) => e.plugin === p.name)
            .map((sk: any) => ({
              href: `${basePath()}/${lang}/docs/plugins/${sk.plugin}/skills/${sk.name}/`,
              label: sk.name,
              description: sk.description,
              titleClassName: "font-mono text-regular break-words",
              descriptionClassName: "text-text-secondary",
            }))
        }))}
      />
    </DocsPageLayout>
  )
}
