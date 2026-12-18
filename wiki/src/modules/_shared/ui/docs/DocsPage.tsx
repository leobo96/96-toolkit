import { useRef, type ReactNode } from 'react'
import { t, type Lang } from '../../lib/i18n'
import { PageFoot } from './PageFoot'
import { hrefFor, labelOf, type NavGroup, type NavItem } from './Sidebar'
import { Breadcrumb, type Crumb } from '@leobo96/design-system/src/components/Breadcrumb/Breadcrumb'
import { OnThisPage, type Heading } from '@leobo96/design-system/src/components/OnThisPage/OnThisPage'
import { PrevNext } from '@leobo96/design-system/src/components/PrevNext/PrevNext'
import { Sidebar } from '@leobo96/design-system/src/components/Sidebar/Sidebar'
import { Chip } from '@leobo96/design-system/src/components/Chip'
import { Typography } from '@leobo96/design-system/src/components/Typography'
// @ts-ignore plain-JS module shared with the Node tests
import { prevNext } from '../../lib/sidebar.js'

export function H2({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2 id={id} className="scroll-mt-header font-mono text-14 font-normal uppercase tracking-120 text-text-secondary">
      {children}
    </h2>
  )
}

type Props = {
  lang: Lang
  sidebar: { groups: NavGroup[] }
  href: string // language-relative href of this page, e.g. plugins/qa/
  crumbs: Crumb[]
  type: string // chip text
  guide?: boolean // How-to guide chip is accented
  where: Array<[string, string]>
  title: string
  mono?: boolean
  updated?: string | null
  edit?: string
  tracked?: boolean
  headings: Heading[]
  children: ReactNode
}

const GROUP_LABEL: Record<string, keyof ReturnType<typeof t>> = {
  overview: 'groupOverview',
  'get-started': 'groupGetStarted',
  guides: 'groupGuides',
  concepts: 'groupConcepts',
  reference: 'groupReference',
  agents: 'groupAgents',
  toolkit: 'groupToolkit',
  resources: 'groupResources',
}

export function DocsPage(p: Props) {
  const s = t(p.lang)
  const groups = p.sidebar.groups.map((g) => ({
    id: g.id,
    title: s[GROUP_LABEL[g.id]] as string,
    items: g.items.map((i) => ({ label: labelOf(p.lang, i), href: hrefFor(p.lang, i.href), mono: i.mono })),
  }))
  const current = hrefFor(p.lang, p.href)
  const link = (i: NavItem | null) => (i ? { label: labelOf(p.lang, i), href: hrefFor(p.lang, i.href), mono: i.mono } : null)
  const crumbs = p.crumbs.map((c) => ({ ...c, href: c.href ? hrefFor(p.lang, c.href) : undefined }))
  const drawer = useRef<HTMLDialogElement>(null)
  const { prev, next } = prevNext(p.sidebar.groups, p.href)
  return (
    <div className="mx-auto flex w-full max-w-page gap-32 px-16">
      <aside className="hidden w-sidebar shrink-0 wide:block">
        <div className="sticky top-header max-h-screen overflow-y-auto py-24">
          <Sidebar label={s.sections} groups={groups} current={current} />
        </div>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col gap-24 py-24">
        <div className="flex items-center justify-between gap-16 wide:hidden">
          <button
            type="button"
            onClick={() => drawer.current?.showModal()}
            className="min-h-44 rounded-2 border border-border-subtle px-12 font-mono text-13 text-text-primary"
          >
            {s.sections}
          </button>
        </div>
        <dialog
          ref={drawer}
          aria-label={s.sections}
          className="m-0 h-screen max-h-screen w-sidebar max-w-full overflow-y-auto bg-surface-page p-16 text-text-primary backdrop:bg-surface-dark/60"
          onClick={(e) => {
            if (e.target === drawer.current) drawer.current?.close()
          }}
        >
          <button
            type="button"
            onClick={() => drawer.current?.close()}
            className="mb-16 min-h-44 rounded-2 border border-border-subtle px-12 font-mono text-13"
          >
            {s.closeSections}
          </button>
          <Sidebar label={s.sections} groups={groups} current={current} />
        </dialog>
        <Breadcrumb label={s.breadcrumb} crumbs={crumbs} />
        <header className="flex flex-col gap-12">
          <p className="where">{p.where.map(([k, v]) => `${k}: ${v}`).join(' · ')}</p>
          <span className={`flex items-center gap-8`}>
            <Chip variant={p.guide ? 'guide' : 'default'}>{p.type}</Chip>
          </span>
          <Typography preset="sectionHeading" as="h1" id="page-title" tabIndex={-1}>
            {p.title}
          </Typography>
        </header>
        <div className="wide:hidden">
          <OnThisPage label={s.onThisPage} headings={p.headings} variant="dropdown" />
        </div>
        <article className="flex min-w-0 flex-col gap-32">{p.children}</article>
        <PageFoot lang={p.lang} updated={p.updated} edit={p.edit} tracked={p.tracked} />
        <PrevNext label={`${s.previous} / ${s.next}`} previousText={s.previous} nextText={s.next} prev={link(prev)} next={link(next)} />
      </div>
      {p.headings.length > 1 ? (
        <div className="hidden w-toc shrink-0 wide:block">
          <div className="sticky top-header py-24">
            <OnThisPage label={s.onThisPage} headings={p.headings} variant="rail" />
          </div>
        </div>
      ) : null}
    </div>
  )
}
