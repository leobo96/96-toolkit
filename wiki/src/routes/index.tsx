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
    <section className="mx-auto flex max-w-measure flex-col gap-16 px-16 py-48">
      <h1 className="font-serif text-sectionHeading">
        96 Toolkit<span className="text-vivid-once">*</span>
      </h1>
      <p className="font-mono text-13 text-text-secondary">
        <a href={`${basePath()}/en/`}>/en/</a> · <a href={`${basePath()}/it/`}>/it/</a>
      </p>
    </section>
  ),
})
