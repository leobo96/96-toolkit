# TanStack Router

## Route tree
- **Routes are an application concern.** Route definitions live in `src/routes/<slice>/` (one folder per slice) and are registered in `vite.config.ts`, not inside `src/modules/<slice>/`. If a module contains route code, extract it into `src/routes/<slice>/`; the module stays HTTP-free and the route component is thin glue mapping route params to component props.
- **Layout routes carry the guards.** Group routes by access: public routes under the app layout (with navigation), auth routes (login, register) directly under the root with no navigation, protected routes under an `authenticated` layout whose `beforeLoad` checks the session, admin routes under a layout whose `beforeLoad` checks the role.
- A guard redirects with `throw redirect({ to })` in `beforeLoad`, never in an effect (`reviewer-frontend-load-speed` rule 2).

## Navigation and params
- Navigate with an object: `useNavigate()({ to: '/path', params })`, not a string.
- Read params with the full route path for type safety: `useParams({ from: '/app/products/$id' })`.
- Search params and navigation stay in route files; child components receive resolved values or callbacks as props (`react-component-rules`).

## Links
- Navigation is a real link, never `onClick={() => navigate(...)}`.
- Wrap the router's `Link` in one app-level link component with variants (the repo's values: names and styles), and never pass `className` at call sites (`react-component-rules`).

## Related
- the `start-server-functions` reference: TanStack Start server functions, the module boundary and the client-bundle rule.
- the `nextjs` reference: the same layering for the Next.js Pages Router.
- `reviewer-frontend-load-speed`: redirects, loaders and effects.
