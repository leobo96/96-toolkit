// Umami website analytics (https://umami.is).
// Rendered once in the root layout (__root.tsx): Umami counts the first page
// view on load and auto-detects client-side navigation (History API) after
// that, so no per-route hook is needed.
//
// The wiki shares one Umami website with leobo96.github.io: one dashboard,
// pages told apart by domain.

export const UMAMI = {
  host: 'https://cloud.umami.is',
  websiteId: 'fd08458b-de84-4a40-9a7b-7c80f261ed34',
}

export function UmamiScript() {
  if (!UMAMI.host || !UMAMI.websiteId) return null
  return (
    <script
      async
      defer
      data-website-id={UMAMI.websiteId}
      src={`${UMAMI.host}/script.js`}
    />
  )
}
