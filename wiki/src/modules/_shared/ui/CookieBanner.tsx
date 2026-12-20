import { useCookieConsent } from '../lib/cookie-consent'

export function CookieBanner() {
  const { consent, accept } = useCookieConsent()

  if (consent !== null) return null

  return (
    <div className="fixed bottom-16 right-16 z-50 border border-border-subtle bg-surface-page px-12 py-8 text-text-secondary">
      <div className="flex items-center gap-4 text-13 leading-150">
        <p>We use cookie-free analytics to understand page traffic.</p>
        <button
          onClick={accept}
          className="rounded border border-border-subtle bg-surface-card px-8 py-2 text-13 text-text-primary hover:bg-surface-hover"
        >
          Accept
        </button>
      </div>
    </div>
  )
}
