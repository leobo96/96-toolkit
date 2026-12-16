import { createFileRoute } from '@tanstack/react-router'
import { basePath } from '../lib/data'

// English is the canonical default: / -> /en/ (meta refresh for the static
// prerender; the hash shim in __root handles old /#/… links first).
export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      { title: '96 Toolkit* — wiki' },
      { httpEquiv: 'refresh', content: `0; url=${basePath()}/en/` },
    ],
  }),
  component: () => (
    <main className="page">
      <aside className="margin" />
      <section>
        <h1>
          96 Toolkit<span className="ast">*</span>
        </h1>
        <p className="note">
          <a href={`${basePath()}/en/`}>/en/</a> · <a href={`${basePath()}/it/`}>/it/</a>
        </p>
      </section>
    </main>
  ),
})
