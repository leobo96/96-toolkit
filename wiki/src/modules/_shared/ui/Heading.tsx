import type { ReactNode } from 'react'
import { Typography } from '@leobo96/design-system/src/components/Typography'

/** A titled block of a docs page. */
export function Block({ id, title, count, children }: { id: string; title: string; count?: number; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-24" aria-labelledby={id}>
      <div className="flex items-baseline gap-12">
        <Typography preset="jobTitle" weight="semibold" as="h2" id={id}>{title}</Typography>
        {count === undefined ? null : (
          <Typography preset="small" fontVariant="mono" tone="secondary" as="span">{count}</Typography>
        )}
      </div>
      {children}
    </section>
  )
}
