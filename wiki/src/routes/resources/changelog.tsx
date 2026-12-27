import { createFileRoute, notFound } from '@tanstack/react-router'
import { basePath } from '../../modules/_shared/data/data'
import { isLang, t, type Lang } from '../../modules/_shared/lib/i18n'

// The changelog page is gone; its address keeps working on hosts without
// redirect rules.
export const Route = createFileRoute('/$lang/docs/resources/changelog')({
  loader: ({ params }) => {
    if (!isLang(params.lang)) throw notFound()
    return { lang: params.lang as Lang }
  },
  head: ({ loaderData }: any) => ({
    meta: [
      { title: '96 Toolkit*' },
      { httpEquiv: 'refresh', content: `0; url=${basePath()}/${loaderData?.lang}/docs/` },
    ],
  }),
  component: () => {
    const { lang } = Route.useLoaderData()
    return (
      <section className="mx-auto max-w-measure px-16 py-48">
        <p className="font-mono text-small text-text-secondary">
          {t(lang).redirecting} <a href={`${basePath()}/${lang}/docs/`}>docs</a>
        </p>
      </section>
    )
  },
})
