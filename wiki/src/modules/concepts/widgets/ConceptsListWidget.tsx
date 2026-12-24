import { DocsPageLayout } from '@leobo96/design-system/src/layout/DocsPageLayout/DocsPageLayout'
import { GroupedLinkList } from '@leobo96/design-system/src/components/GroupedLinkList'
import { Typography } from '@leobo96/design-system/src/components/Typography'
import { basePath } from '../../_shared/data/data';
import { t, type Lang } from '../../_shared/lib/i18n';
import { docsSidebar } from '../../_shared/lib/model';
import { prevNext } from '../../_shared/lib/sidebar.js';

export function ConceptsListWidget({ lang, concepts }: { lang: Lang; concepts: any[] }) {
  const s = t(lang)
  return (
    <DocsPageLayout
      lang={lang}
      sidebar={docsSidebar()}
      href="docs/concepts/"
      crumbs={[{ title: s.groupToolkit, href: 'docs/' }, { title: s.navConcepts }]}
      type={s.typeNavigation}
      where={[[s.whereLabelSection, s.groupToolkit], [s.whereLabelType, s.typeNavigation]]}
      title={s.navConcepts}
      tracked={false}
      t={t}
      basePath={basePath}
      prevNext={prevNext}
      headings={[]}
    >
      <Typography preset="body" tone="secondary">{s.conceptsLede}</Typography>
      <GroupedLinkList
        variant="stacked"
        items={concepts.map((c: any) => ({
          href: `${basePath()}/${lang}/docs/concepts/${c.slug}/`,
          label: c.title,
          description: c.lede.replace(/[`*]/g, ''),
          titlePreset: "body",
          titleClassName: "font-semibold",
        }))}
      />
    </DocsPageLayout>
  )
}
