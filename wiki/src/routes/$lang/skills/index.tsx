import { createFileRoute, notFound } from '@tanstack/react-router'
import { DocsPage } from '../../../features/docs/components/DocsPage'
import { IndexSection } from '@leobo96/design-system/src/components/IndexSection'
import { SkillRow } from '../../../shared/ui/ui'
import { Typography } from '@leobo96/design-system/src/components/Typography'
import { counts, plugins, skills } from '../../../shared/data/data'
import { isLang, t, type Lang } from '../../../shared/lib/i18n'
import { toolkitSidebar } from '../../../shared/lib/model'
// @ts-ignore plain-JS module shared with scripts/verify.mjs
import { searchEntries } from '../../../shared/lib/search.js'

export const Route = createFileRoute('/$lang/skills/')({
  loader: ({ params }) => {
    if (!isLang(params.lang)) throw notFound()
    return { lang: params.lang as Lang }
  },
  head: () => ({ meta: [{ title: 'Skills — 96 Toolkit*' }] }),
  component: SkillsIndex,
})

function SkillsIndex() {
  const { lang } = Route.useLoaderData()
  const s = t(lang)
  const [q, setQ] = useState('')
  const entries = useMemo(
    () => skills.map((sk) => ({ ...sk, type: 'skill', title: sk.name, text: `${sk.description} ${sk.intents.join(' ')}` })),
    [],
  )
  const shown: any[] = q.trim() ? searchEntries(entries, q, entries.length) : entries
  const withSkills = plugins.filter((p) => shown.some((e) => e.plugin === p.name))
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
      headings={plugins.filter((p) => p.skillCount > 0).map((p) => ({ id: p.name, title: p.displayName }))}
    >
      <Typography preset="controlLabel" as="p">{counts.publicSkills} {s.publicSkills}</Typography>
      {lang === 'it' ? <Typography preset="controlLabel" as="p">{s.dataInEnglish}</Typography> : null}
      <label className="flex flex-col gap-8">
        <span>
          <Typography preset="controlLabel" as="span">{s.filterSkills}</Typography>
        </span>
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={s.searchSkills}
          className="min-h-44 w-full max-w-measure rounded-2 border border-border-subtle bg-surface-page px-12 font-mono text-16 text-text-primary"
        />
      </label>
      <Typography preset="controlLabel" as="p" aria-live="polite">
        {shown.length} {s.results}
      </Typography>
      {shown.length === 0 ? <Typography preset="intro" as="p">{s.noMatches}</Typography> : null}
      {withSkills.map((p) => (
        <IndexSection key={p.name} id={p.name} title={p.displayName}>
          <ul>
            {shown.filter((e) => e.plugin === p.name).map((sk) => (
              <SkillRow key={sk.name} lang={lang} skill={sk} />
            ))}
          </ul>
        </IndexSection>
      ))}
    </DocsPage>
  )
}
