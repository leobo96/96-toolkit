import { Card } from '@leobo96/design-system/src/components/Card'
import { CardGrid } from '@leobo96/design-system/src/components/CardGrid'
import { Typography } from '@leobo96/design-system/src/components/Typography'
import { basePath, data } from '../../_shared/data/data'
import { t, type Lang } from '../../_shared/lib/i18n'
import { ContentIcon } from '../../_shared/ui/ContentIcon'
import { DocsPage } from '../../_shared/ui/DocsPage'

/** The first sentence, as plain text. */
const firstSentence = (text: string) => text.replace(/[`*]/g, '').split(/(?<=\.)\s/)[0]

export function ConceptsListWidget({ lang, concepts }: { lang: Lang; concepts: any[] }) {
  const s = t(lang)
  return (
    <DocsPage
      lang={lang}
      row="docs/concepts/"
      section={s.navConcepts}
      crumbs={[{ title: s.navConcepts }, { title: s.allConcepts }]}
      title={s.navConcepts}
      edit="wiki/content/en/sections.json"
    >
      <div className="flex flex-col gap-32">
        <Typography preset="body">{s.conceptsLede}</Typography>
        <CardGrid columns={2} phone={1}>
          {concepts.map((c) => (
            <Card
              key={c.slug}
              title={c.title}
              href={`${basePath()}/${lang}/docs/concepts/${c.slug}/`}
              icon={<ContentIcon icon={data.icons.concepts[c.slug]} />}
              line={firstSentence(c.lede)}
            />
          ))}
        </CardGrid>
      </div>
    </DocsPage>
  )
}
