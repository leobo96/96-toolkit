import { t, type Lang } from '../../lib/i18n'
import { ExternalLink } from '@leobo96/design-system/src/components/ExternalLink'
import { Icon } from '@leobo96/design-system/src/components/Icon'

export const EDIT_BASE = 'https://github.com/leobo96/96-toolkit/edit/main/'

export function PageFoot({ lang, updated, edit, tracked = true }: { lang: Lang; updated?: string | null; edit?: string; tracked?: boolean }) {
  const s = t(lang)
  return (
    <div className="flex flex-wrap justify-between gap-x-24 gap-y-8 font-mono text-13 text-text-secondary">
      <span>{tracked ? (updated ? `${s.lastUpdated}: ${updated}` : s.notTracked) : null}</span>
      {edit ? (
        <ExternalLink href={`${EDIT_BASE}${edit}`} className="inline-flex min-h-44 items-center">
          {s.editPage} ↗ <Icon id="external" />
        </ExternalLink>
      ) : null}
    </div>
  )
}
