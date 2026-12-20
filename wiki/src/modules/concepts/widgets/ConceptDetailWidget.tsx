import { DocsPageLayout } from '@leobo96/design-system/src/components/DocsPageLayout/DocsPageLayout'
import { Prose } from '@leobo96/design-system/src/components/Prose/Prose'
import { FallbackNote } from '@leobo96/design-system/src/components/FallbackNote'
import { Typography } from '@leobo96/design-system/src/components/Typography'
import { basePath } from '../../_shared/data/data';
import { t, type Lang } from '../../_shared/lib/i18n';
import { toolkitSidebar } from '../../_shared/lib/model';
import { sanitizeHtml } from '../../_shared/lib/sanitize';
import { prevNext } from '../../_shared/lib/sidebar.js';

export function ConceptDetailWidget({ lang, concept, plugin }: { lang: Lang; concept: any; plugin: any }) {
  const s = t(lang)
  return (
    <DocsPageLayout
      lang={lang}
      sidebar={toolkitSidebar()}
      href={`concepts/${concept.slug}/`}
      crumbs={[{ title: s.navConcepts, href: 'concepts/' }, { title: concept.title }]}
      type={s.typeConcept}
      where={[[s.whereLabelSection, s.navConcepts], ...(plugin ? [[s.conceptPlugin, plugin.name]] : []), [s.whereLabelType, s.typeConcept]]}
      title={concept.title}
      updated={concept.updated}
      edit={concept.edit}
      editBase="https://github.com/leobo96/96-toolkit/edit/main/"
      t={t}
      basePath={basePath}
      prevNext={prevNext}
      headings={[]}
    >
      {lang === 'it' ? <FallbackNote text={s.fallback} /> : null}
      <Prose dangerouslySetInnerHTML={{ __html: sanitizeHtml(concept.html) }} />
    </DocsPageLayout>
  )
}
