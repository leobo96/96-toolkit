import { useCookieConsent } from '../lib/cookie-consent'
import { t, type Lang } from '../lib/i18n'

export function CookieBanner({ lang }: { lang: Lang }) {
  const s = t(lang)
  const { consent, accept } = useCookieConsent()

  if (consent !== null) return null

  return (
    <div data-cookie-banner className="sticky bottom-0 z-50 border-0 border-t border-solid border-border-subtle bg-surface-page px-16 py-8 text-text-secondary">
      <div className="flex items-center justify-between gap-16 font-mono text-small">
        <p>{s.cookieText}</p>
        <button
          onClick={accept}
          className="min-h-44 min-w-44 shrink-0 rounded-8 border border-border-subtle bg-surface-card px-12 font-mono text-small text-text-primary hover:bg-surface-page"
        >
          {s.cookieAccept}
        </button>
      </div>
    </div>
  )
}
