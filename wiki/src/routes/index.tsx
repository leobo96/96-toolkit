import { createFileRoute } from '@tanstack/react-router'
import { basePath } from '../modules/_shared/data/data'
import { Typography } from '@leobo96/design-system/src/components/Typography'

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
      <Typography preset="sectionHeading" weight="semibold" as="h1">
        96 Toolkit<span className="text-vivid-once">*</span>
      </Typography>
      <Typography preset="body" tone="secondary" as="p">
        <a href={`${basePath()}/en/`}>/en/</a> · <a href={`${basePath()}/it/`}>/it/</a>
      </Typography>
    </section>
  ),
})
