// Umami website analytics (https://umami.is).
// Rendered once in the root layout (__root.tsx): Umami counts the first page
// view on load and auto-detects client-side navigation (History API) after
// that, so no per-route hook is needed.
//
// Tracking is OFF until you fill in HOST and WEBSITE_ID from your Umami
// dashboard (Settings → Websites → your site). The wiki is a separate Umami
// website from leobo96.github.io, so use its own website ID here.

export const UMAMI = {
  host: '',      // your Umami tracker host, no trailing slash (e.g. 'https://gateway.umami.is')
  websiteId: '', // the Website ID (UUID) shown on the Umami dashboard
}

export function UmamiScript() {
  if (!UMAMI.host || !UMAMI.websiteId) return null
  return (
    <script
      async
      defer
      data-website-id={UMAMI.websiteId}
      src={`${UMAMI.host}/umami.js`}
    />
  )
}
