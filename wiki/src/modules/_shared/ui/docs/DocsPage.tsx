import { t } from '../../lib/i18n'
// @ts-ignore plain-JS module shared with the Node tests
import { prevNext } from '../../lib/sidebar.js'
import { basePath } from '../../data/data'
import { DocsPageLayout, type DocsPageLayoutProps, H2 } from './DocsPageLayout'

export { H2 }

export type Props = Omit<DocsPageLayoutProps, 't' | 'basePath' | 'prevNext'>

// Concrete wrapper: wires the real wiki dependencies (i18n `t`, basePath,
// prevNext) into the abstract DocsPageLayout. Consumers keep importing
// { DocsPage, H2 } from this file unchanged.
export function DocsPage(p: Props) {
  return (
    <DocsPageLayout
      {...p}
      t={t}
      basePath={basePath}
      prevNext={prevNext}
    />
  )
}
