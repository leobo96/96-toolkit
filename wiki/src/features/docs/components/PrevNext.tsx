import { t, type Lang } from '../../../shared/lib/i18n'
import { hrefFor, labelOf, type NavItem } from './Sidebar'
import { Typography } from '@leobo96/design-system/src/components/Typography'

export function PrevNext({ lang, prev, next }: { lang: Lang; prev: NavItem | null; next: NavItem | null }) {
  const s = t(lang)
  if (!prev && !next) return null
  return (
    <nav aria-label={`${s.previous} / ${s.next}`} className="flex flex-wrap justify-between gap-16 border-t border-border-subtle pt-24">
      {prev ? (
        <a href={hrefFor(lang, prev.href)} rel="prev" className="flex min-h-44 flex-col no-underline">
          <span>
            <Typography preset="controlLabel" as="span">← {s.previous}</Typography>
          </span>
          <span className={prev.mono ? 'font-mono text-16' : 'text-16'}>{labelOf(lang, prev)}</span>
        </a>
      ) : (
        <span />
      )}
      {next ? (
        <a href={hrefFor(lang, next.href)} rel="next" className="flex min-h-44 flex-col items-end text-right no-underline">
          <span>
            <Typography preset="controlLabel" as="span">{s.next} →</Typography>
          </span>
          <span className={next.mono ? 'font-mono text-16' : 'text-16'}>{labelOf(lang, next)}</span>
        </a>
      ) : null}
    </nav>
  )
}
