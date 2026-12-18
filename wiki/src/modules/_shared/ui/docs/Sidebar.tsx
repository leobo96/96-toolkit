import { basePath } from '../../data/data'
import { t, type Lang } from '../../lib/i18n'

export type NavItem = { title: string; key?: string; href: string; mono?: boolean }
export type NavGroup = { id: string; title: string; items: NavItem[] }

// Static labels carry an i18n key; page titles (skill names, concept titles) stay as they are.
export const labelOf = (lang: Lang, item: NavItem) => ((item.key && (t(lang) as any)[item.key]) as string) || item.title

export const hrefFor = (lang: Lang, href: string) => `${basePath()}/${lang}/${href}`
