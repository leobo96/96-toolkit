import { useState, useMemo } from 'react'
import { DocsPage } from '../../_shared/ui/docs/DocsPage'
import { LinkRow } from '@leobo96/design-system/src/components/LinkRow'
import { basePath } from '../../_shared/data/data'
import { IndexSection } from '@leobo96/design-system/src/components/IndexSection'
import { Typography } from '@leobo96/design-system/src/components/Typography'
import { t, type Lang } from '../../_shared/lib/i18n'
import { toolkitSidebar } from '../../_shared/lib/model'
import { searchEntries } from '../../_shared/lib/search.js'

export function SkillsListWidget({ lang, data, plugins: allPlugins }: { lang: Lang; data: any; plugins: any[] }) {
  const s = t(lang)
  const [q, setQ] = useState('')
  const entries = useMemo(
    () =>
      allPlugins.flatMap((p) =>
        (data.skills || []).filter((sk: any) => sk.plugin === p.name).map((sk: any) => ({
          ...sk,
          type: 'skill',
          title: sk.name,
          text: `${sk.description} ${sk.intents.join(' ')}`,
        }))
      ),
    [allPlugins, data.skills]
  )
  const shown = q.trim() ? searchEntries(entries, q, entries.length) : entries
  const withSkills = allPlugins.filter((p: any) => shown.some((e: any) => e.plugin === p.name))

  return (
    <DocsPage
      lang={lang}
      sidebar={toolkitSidebar()}
      href="skills/"
      crumbs={[{ title: s.navReference }, { title: s.allSkills }]}
      type={s.typeReference}
      where={[[s.whereLabelSection, s.navReference], [s.whereLabelType, s.typeReference]]}
      title={s.allSkills}
      tracked={false}
      headings={allPlugins.filter((p: any) => p.skillCount > 0).map((p: any) => ({ id: p.name, title: p.displayName }))}
    >
      <Typography preset="controlLabel" as="p">{data.counts?.publicSkills ?? ''} {s.publicSkills}</Typography>
      {lang === 'it' ? <Typography preset="controlLabel" as="p">{s.dataInEnglish}</Typography> : null}
      <label className="flex flex-col gap-8">
        <span>
          <Typography preset="controlLabel" as="span">{s.filterSkills}</Typography>
        </span>
        <input
          type="search"
          value={q}
          onChange={(e: any) => setQ(e.target.value)}
          placeholder={s.searchSkills}
          className="min-h-44 w-full max-w-measure rounded-2 border border-border-subtle bg-surface-page px-12 font-mono text-16 text-text-primary"
        />
      </label>
      <Typography preset="controlLabel" as="p" aria-live="polite">
        {shown.length} {s.results}
      </Typography>
      {shown.length === 0 ? <Typography preset="intro" as="p">{s.noMatches}</Typography> : null}
      {withSkills.map((p: any) => (
        <IndexSection key={p.name} id={p.name} title={p.displayName}>
          <ul>
            {shown
              .filter((e: any) => e.plugin === p.name)
              .map((sk: any) => (
                <li key={sk.name}>
                  <LinkRow
                    href={`${basePath()}/${lang}/plugins/${sk.plugin}/skills/${sk.name}/`}
                    title={sk.name}
                    description={sk.description}
                    meta={sk.plugin}
                    titleClassName="font-mono text-14 break-words phone:w-sidebar"
                    descriptionClassName="text-text-secondary"
                    metaClassName="font-mono text-13 text-text-secondary"
                  />
                </li>
              ))}
          </ul>
        </IndexSection>
      ))}
    </DocsPage>
  )
}
