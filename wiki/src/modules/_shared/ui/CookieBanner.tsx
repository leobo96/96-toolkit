import { useCookieConsent } from '../lib/cookie-consent'

export function CookieBanner() {
  const { consent, accept } = useCookieConsent()

  if (consent !== null) return null

  return (
    <div
      style={{
        position: 'fixed',
        bottom: 'var(--spacing-16)',
        left: 'var(--spacing-16)',
        zIndex: 'var(--z-index-50)',
        padding: 'var(--spacing-12) var(--spacing-8)',
      }}
      className="border border-border-subtle bg-surface-page text-text-secondary"
    >
      <div className="flex items-center gap-4">
        <p>We use cookie-free analytics to understand page traffic.</p>
        <button
          onClick={accept}
          className="rounded border border-border-subtle bg-surface-card px-12 py-8 text-small text-text-primary"
        >
          Accept
        </button>
      </div>
    </div>
  )
}
