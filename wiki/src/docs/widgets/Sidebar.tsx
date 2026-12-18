import { basePath } from '../../modules/shared/data/data'
import { t, type Lang } from '../../modules/shared/lib/i18n'

export type NavItem = { title: string; key?: string; href: string; mono?: boolean }
export type NavGroup = { id: string; title: string; items: NavItem[] }

const LABEL: Record<string, keyof ReturnType<typeof t>> = {
  overview: 'groupOverview',
  'get-started': 'groupGetStarted',
  guides: 'groupGuides',
  concepts: 'groupConcepts',
  reference: 'groupReference',
  agents: 'groupAgents',
  toolkit: 'groupToolkit',
  resources: 'groupResources',
}

// Static labels carry an i18n key; page titles (skill names, concept titles) stay as they are.
export const labelOf = (lang: Lang, item: NavItem) => ((item.key && (t(lang) as any)[item.key]) as string) || item.title

export const hrefFor = (lang: Lang, href: string) => `${basePath()}/${lang}/${href}`

// Grouped navigation. Each group is a <details>; the group holding the current page is open.
export function Sidebar({ lang, groups, current }: { lang: Lang; groups: NavGroup[]; current: string }) {
  const s = t(lang)
  return (
    <nav aria-label={s.sections} className="flex flex-col gap-16">
      {groups.map((g) => (
        <details key={g.id} open={g.items.some((i) => i.href === current) || g.items.length < 2}>
          <summary className="flex min-h-44 cursor-pointer items-center font-mono text-13 uppercase tracking-120 text-text-secondary">
            {s[LABEL[g.id]] as string}
          </summary>
          <ul className="flex flex-col">
            {g.items.map((i) => {
              const on = i.href === current
              return (
                <li key={i.href}>
                  <a
                    href={hrefFor(lang, i.href)}
                    aria-current={on ? 'page' : undefined}
                    className={`flex min-h-44 items-center border-l-2 px-12 text-16 no-underline ${i.mono ? 'font-mono text-14' : ''} ${
                      on ? 'border-accent-text-small font-semibold text-accent-text-small' : 'border-border-subtle text-text-primary'
                    }`}
                  >
                    {labelOf(lang, i)}
                  </a>
                </li>
              )
            })}
          </ul>
        </details>
      ))}
    </nav>
  )
}
