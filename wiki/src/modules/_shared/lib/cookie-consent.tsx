import { useSyncExternalStore } from 'react'

/* One store, so accepting in the banner starts tracking on the same page. */
const KEY = 'cookie-consent'
const listeners = new Set<() => void>()
// Blocked storage throws: the answer then lasts for this page only.
const session: { answer: boolean | null } = { answer: null }

function read(): boolean | null {
  try {
    const stored = localStorage.getItem(KEY)
    return stored === 'true' ? true : stored === 'false' ? false : session.answer
  } catch {
    return session.answer
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  window.addEventListener('storage', listener)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('storage', listener)
  }
}

function accept() {
  session.answer = true
  try {
    localStorage.setItem(KEY, 'true')
  } catch {}
  listeners.forEach((listener) => listener())
}

export function useCookieConsent() {
  const consent = useSyncExternalStore(subscribe, read, () => null)
  return { consent, accept }
}
