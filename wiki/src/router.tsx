import { createRouter } from '@tanstack/react-router'
import { routeTree } from './routeTree.gen'

export function getRouter() {
  return createRouter({
    routeTree,
    // BASE_URL carries the GitHub Pages project-site prefix when CI sets
    // BASE_PATH; '/' on a custom domain or Vercel.
    basepath: import.meta.env.BASE_URL.replace(/\/$/, '') || undefined,
    scrollRestoration: true,
  })
}

declare module '@tanstack/react-router' {
  interface Register {
    router: ReturnType<typeof getRouter>
  }
}
