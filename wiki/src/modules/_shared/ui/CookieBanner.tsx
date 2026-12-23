import { useCookieConsent } from '../lib/cookie-consent'

export function CookieBanner() {
  const { consent, accept } = useCookieConsent()

  if (consent !== null) return null

  return (
    <div className="fixed bottom-16 left-16 max-phone:right-16 z-50 border border-border-subtle bg-surface-page px-12 py-8 text-text-secondary">
      <div className="flex items-center gap-4 text-small">
        <p>We use cookie-free analytics to understand page traffic.</p>
        <button
          onClick={accept}
          className="min-h-44 min-w-44 rounded-2 border border-border-subtle bg-surface-card px-12 font-mono text-small text-text-primary hover:bg-surface-page"
        >
          Accept
        </button>
      </div>
    </div>
  )
}
