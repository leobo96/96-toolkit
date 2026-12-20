import { useCookieConsent } from '../lib/cookie-consent'

export function CookieBanner() {
  const { consent, accept } = useCookieConsent()

  if (consent !== null) return null

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-border-subtle bg-surface-page p-16 text-center text-text-secondary">
      <p className="text-13 leading-150">
        We use cookie-free analytics to understand page traffic.
        <button
          onClick={accept}
          className="ml-12 rounded border border-border-subtle bg-surface-card px-12 py-4 text-13 text-text-primary hover:bg-surface-hover"
        >
          Accept
        </button>
      </p>
    </div>
  )
}
