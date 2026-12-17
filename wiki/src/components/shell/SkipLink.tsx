import { t, type Lang } from '../../lib/i18n'

// First focusable element on every page; visible only while focused.
export function SkipLink({ lang }: { lang: Lang }) {
  return (
    <a
      href="#page-title"
      className="sr-only focus:not-sr-only focus:fixed focus:left-16 focus:top-8 focus:z-50 focus:bg-surface-page focus:px-16 focus:py-12 focus:text-text-primary focus:border focus:border-text-primary"
    >
      {t(lang).skipToContent}
    </a>
  )
}
