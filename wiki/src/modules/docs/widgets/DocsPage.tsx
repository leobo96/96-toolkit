import { useRef, type ReactNode } from 'react'
import { t, type Lang } from '../../_shared/lib/i18n'
import { Breadcrumb, type Crumb } from './Breadcrumb'
import { OnThisPage, type Heading } from './OnThisPage'
import { PageFoot } from './PageFoot'
import { PrevNext } from './PrevNext'
import { Sidebar, type NavGroup } from './Sidebar'
import { Chip } from '@leobo96/design-system/src/components/Chip'
import { Typography } from '@leobo96/design-system/src/components/Typography'
// @ts-ignore plain-JS module shared with the Node tests
import { prevNext } from '../../_shared/lib/sidebar.js'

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

export function DocsPage(p: Props) {
  const s = t(p.lang)
  const drawer = useRef<HTMLDialogElement>(null)
  const { prev, next } = prevNext(p.sidebar.groups, p.href)
  return (
    <div className="mx-auto flex w-full max-w-page gap-32 px-16">
      <aside className="hidden w-sidebar shrink-0 wide:block">
        <div className="sticky top-header max-h-screen overflow-y-auto py-24">
          <Sidebar lang={p.lang} groups={p.sidebar.groups} current={p.href} />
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
          <Sidebar lang={p.lang} groups={p.sidebar.groups} current={p.href} />
        </dialog>
        <Breadcrumb lang={p.lang} crumbs={p.crumbs} />
        <header className="flex flex-col gap-12">
          <p className="where">{p.where.map(([k, v]) => `${k}: ${v}`).join(' · ')}</p>
          <span className={`flex items-center gap-8`}>
            <Chip variant={p.guide ? 'guide' : 'default'}>{p.type}</Chip>
          </span>
          <Typography preset="sectionHeading" as="h1" id="page-title" tabIndex={-1}>
            {p.title}
          </Typography>
        </header>
        <OnThisPage lang={p.lang} headings={p.headings} variant="dropdown" />
        <article className="flex min-w-0 flex-col gap-32">{p.children}</article>
        <PageFoot lang={p.lang} updated={p.updated} edit={p.edit} tracked={p.tracked} />
        <PrevNext lang={p.lang} prev={prev} next={next} />
      </div>
      <OnThisPage lang={p.lang} headings={p.headings} variant="rail" />
    </div>
  )
}
