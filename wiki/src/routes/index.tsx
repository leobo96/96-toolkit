import { createFileRoute } from '@tanstack/react-router'
import { basePath } from '../modules/_shared/data/data'
import { isLang, type Lang } from '../modules/_shared/lib/i18n'
import { HomeWidget } from '../home/widgets/HomeWidget'

// English is the canonical default: / -> /en/ (meta refresh for the static
// prerender; the hash shim in __root handles old /#/… links first).
export const Route = createFileRoute('/')({
  loader: ({ params }) => {
    return { lang: 'en' as Lang }
  },
  head: () => ({
    meta: [
      { title: '96 Toolkit* — wiki' },
      { httpEquiv: 'refresh', content: `0; url=${basePath()}/en/` },
    ],
  }),
  component: () => {
    const { lang } = Route.useLoaderData()
    return <HomeWidget lang={lang} data={undefined} pluginByName={undefined} />
  },
})
