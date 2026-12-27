import { useState } from 'react'
import { CardGrid } from '@leobo96/design-system/src/components/CardGrid'
import { EmptyState } from '@leobo96/design-system/src/components/EmptyState'
import { FilterField } from '@leobo96/design-system/src/components/FilterField'
import { TypeNav } from '@leobo96/design-system/src/components/TypeNav'
import { Typography } from '@leobo96/design-system/src/components/Typography'
import { t, type Lang } from '../../_shared/lib/i18n'
import { orderedPlugins } from '../../_shared/lib/model'
import { searchEntries } from '../../_shared/lib/search.js'
import { Block } from '../../_shared/ui/Heading'
import { DocsPage } from '../../_shared/ui/DocsPage'
import { skillCard } from './SkillCard'

export function SkillsListWidget({ lang, entries, counts }: { lang: Lang; entries: any[]; counts: any }) {
  const s = t(lang)
  const [q, setQ] = useState('')
  const shown: any[] = q.trim() ? searchEntries(entries, q, entries.length) : entries
  const plugins = orderedPlugins()
  const order = plugins.map((p) => p.name)
  // "Start here" first, then the order of the purpose groups, then the name.
  const sorted = [...shown].sort((a, b) =>
    Number(b.startHere) - Number(a.startHere) || order.indexOf(a.plugin) - order.indexOf(b.plugin) || a.name.localeCompare(b.name))
  const of = (kind: string) => sorted.filter((e) => e.kind === kind)
  const byPlugin = plugins
    .map((p) => ({ plugin: p, skills: of('skill').filter((e) => e.plugin === p.name) }))
    .filter((g) => g.skills.length)
  const types = [
    { id: 'use-cases', title: s.useCases, kind: 'use-case' },
    { id: 'skills', title: s.skillsByPlugin, kind: 'skill' },
    { id: 'rules', title: s.rules, kind: 'rule' },
    { id: 'ports', title: s.ports, kind: 'port' },
  ].filter((type) => of(type.kind).length)

  return (
    <DocsPage
      lang={lang}
      row="docs/skills/"
      section={s.navReference}
      crumbs={[{ title: s.navReference }, { title: s.allSkills }]}
      title={s.allSkills}
      edit="wiki/content/en/sections.json"
      headings={types.flatMap((type) => [
        { id: type.id, title: type.title },
        ...(type.kind === 'skill' ? byPlugin.map((g) => ({ id: `by-${g.plugin.name}`, title: g.plugin.displayName, level: 3 })) : []),
      ])}
    >
      <div className="flex flex-col gap-16">
        <Typography preset="small" fontVariant="mono" tone="secondary" as="p">
          {counts.publicSkills} {s.skillsCount} · {counts.ownerSkills} {s.ownerShort} · {s.totalsInclude}
        </Typography>
        {lang === 'it' ? <Typography preset="small" fontVariant="mono" tone="secondary" as="p">{s.dataInEnglish}</Typography> : null}
        <FilterField label={s.filterSkills} clearLabel={s.paletteClear} value={q} onChange={setQ} />
        <p className="sr-only" aria-live="polite">{q.trim() ? `${shown.length} ${s.results}` : ''}</p>
        {types.length ? (
        <TypeNav
          label={s.jumpToType}
          // Only the types on screen, with the count their heading shows.
          items={types.map((type) => ({
            label: type.kind === 'skill' ? s.allSkills : type.title,
            href: `#${type.id}`,
            count: of(type.kind).length,
          }))}
        />
        ) : null}
      </div>
      {shown.length === 0 ? (
        <EmptyState message={`${s.paletteEmpty} “${q}”`} actionLabel={s.showAllSkills} onAction={() => setQ('')} />
      ) : null}
      {types.map((type) => (
        <Block key={type.id} id={type.id} title={type.title} count={of(type.kind).length}>
          {type.kind === 'skill' ? (
            byPlugin.map((g) => (
              <div key={g.plugin.name} className="flex flex-col gap-12">
                <div className="flex items-baseline gap-12">
                  <Typography preset="lead" as="h3" id={`by-${g.plugin.name}`}>{g.plugin.displayName}</Typography>
                  <Typography preset="small" fontVariant="mono" tone="secondary" as="span">{g.skills.length}</Typography>
                </div>
                <CardGrid>{g.skills.map((skill) => skillCard(lang, skill))}</CardGrid>
              </div>
            ))
          ) : (
            <CardGrid columns={2}>{of(type.kind).map((skill) => skillCard(lang, skill, { withPlugin: true }))}</CardGrid>
          )}
        </Block>
      ))}
    </DocsPage>
  )
}
