import type { ReactNode } from 'react'
import { DocsPageLayout } from '@leobo96/design-system/src/layout/DocsPageLayout/DocsPageLayout'
import type { Crumb } from '@leobo96/design-system/src/components/Breadcrumb'
import type { Heading } from '@leobo96/design-system/src/components/OnThisPage'
import { basePath } from '../data/data'
import { t, type Lang } from '../lib/i18n'
import { docsSidebar } from '../lib/model'

const EDIT_BASE = 'https://github.com/leobo96/96-toolkit/edit/main/'
// The docs have no previous/next links and no "last updated" line.
const noNeighbours = () => ({ prev: null, next: null })

/** A docs page of this wiki: the shared layout with the wiki's sidebar and copy. */
export function DocsPage({
  lang, row, section, crumbs, title, mono, edit, headings = [], children,
}: {
  lang: Lang
  /** The sidebar row this page belongs to, e.g. `docs/agents/`. */
  row: string
  /** The sidebar section: the eyebrow on a phone. */
  section: string
  crumbs: Crumb[]
  title: string
  mono?: boolean
  /** The repo file behind the page. */
  edit: string
  headings?: Heading[]
  children: ReactNode
}) {
  return (
    <DocsPageLayout
      lang={lang}
      t={t}
      basePath={basePath}
      prevNext={noNeighbours}
      sidebar={docsSidebar()}
      href={row}
      crumbs={crumbs}
      type={section}
      where={[]}
      title={title}
      mono={mono}
      tracked={false}
      edit={edit}
      editBase={EDIT_BASE}
      headings={headings}
    >
      {children}
    </DocsPageLayout>
  )
}
