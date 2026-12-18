import { t, type Lang } from '../../../shared/lib/i18n'
import { hrefFor } from './Sidebar'

export type Crumb = { title: string; href?: string }

export function Breadcrumb({ lang, crumbs }: { lang: Lang; crumbs: Crumb[] }) {
  const s = t(lang)
  return (
    <nav aria-label={s.breadcrumb} className="font-mono text-13 text-text-secondary">
      <ol className="flex flex-wrap items-center gap-x-8">
        {crumbs.map((c, i) => (
          <li key={`${c.title}-${i}`} className="flex items-center gap-8">
            {c.href ? (
              <a href={hrefFor(lang, c.href)} className="inline-flex min-h-44 items-center">
                {c.title}
              </a>
            ) : (
              <span aria-current={i === crumbs.length - 1 ? 'page' : undefined}>{c.title}</span>
            )}
            {i < crumbs.length - 1 ? <span aria-hidden="true">/</span> : null}
          </li>
        ))}
      </ol>
    </nav>
  )
}
