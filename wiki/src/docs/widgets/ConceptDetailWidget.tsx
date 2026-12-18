import { DocsPage } from '../DocsPage'
import { Typography } from '@leobo96/design-system/src/components/Typography'
import { t, type Lang } from '../../modules/shared/lib/i18n'
import { toolkitSidebar } from '../../modules/shared/lib/model'

export function ConceptDetailWidget({ lang, concept, plugin, s }: { lang: Lang; concept: any; plugin: any; s: ReturnType<typeof t> }) {
  return (
    <DocsPage
      lang={lang}
      sidebar={toolkitSidebar()}
      href={`concepts/${concept.slug}/`}
      crumbs={[{ title: s.navConcepts, href: 'concepts/' }, { title: concept.title }]}
      type={s.typeConcept}
      where={[[s.whereLabelSection, s.navConcepts], ...(plugin ? [[s.conceptPlugin, plugin.name]] : []), [s.whereLabelType, s.typeConcept]]}
      title={concept.title}
      updated={concept.updated}
      edit={concept.edit}
      headings={[]}
    >
      <div className="prose-doc" dangerouslySetInnerHTML={{ __html: concept.html }} />
    </DocsPage>
  )
}
