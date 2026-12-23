// The wiki's text roles. The library's Typography dropped these on 21 Dec, so
// the wiki keeps them here, on the tokens in theme-restore.css.
import type { ComponentPropsWithRef, ElementType } from 'react'

const ROLES = {
  sectionHeading: 'font-serif text-sectionHeading text-text-primary max-phone:text-sectionHeading-phone',
  intro: 'font-serif text-intro text-text-secondary',
  entryTitleCompact: 'font-serif text-entryTitleCompact',
  metaLabel: 'font-mono text-metaLabel uppercase text-text-secondary',
  controlLabel: 'font-mono text-controlLabel text-text-secondary',
}

type Props<T extends ElementType> = { preset: keyof typeof ROLES; as?: T } & Omit<
  ComponentPropsWithRef<T>,
  'as' | 'className' | 'preset'
>

export function Typography<T extends ElementType = 'p'>({ preset, as, ...props }: Props<T>) {
  const Tag: ElementType = as ?? 'p'
  return <Tag {...props} className={ROLES[preset]} />
}
