import { useState, useEffect } from 'react'

export function useCookieConsent() {
  const [consent, setConsent] = useState<boolean | null>(null)

  useEffect(() => {
    const stored = localStorage.getItem('cookie-consent')
    if (stored === 'true') setConsent(true)
    else if (stored === 'false') setConsent(false)
    else setConsent(null)
  }, [])

  const accept = () => {
    localStorage.setItem('cookie-consent', 'true')
    setConsent(true)
  }

  return { consent, accept }
}
