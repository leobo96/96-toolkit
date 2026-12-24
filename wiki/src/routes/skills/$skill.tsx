import { createFileRoute, notFound } from '@tanstack/react-router'
import { basePath, skillByName } from '../../modules/_shared/data/data'
import { isLang, t, type Lang } from '../../modules/_shared/lib/i18n'

// Flat alias /<lang>/skills/<skill>/ -> canonical nested
// /<lang>/plugins/<plugin>/skills/<skill>/ (ownership stays visible in the canonical URL). Static redirect page: GitHub
// Pages has no server redirects.
export const Route = createFileRoute('/$lang/docs/skills/$skill')({
  loader: ({ params }) => {
    if (!isLang(params.lang)) throw notFound()
    const skill = skillByName[params.skill]
    if (!skill) throw notFound()
    return { lang: params.lang as Lang, skill }
  },
  head: ({ loaderData }: any) => ({
    meta: [
      { title: `${loaderData?.skill?.name ?? ''} — 96 Toolkit*` },
      {
        httpEquiv: 'refresh',
        content: `0; url=${basePath()}/${loaderData?.lang}/docs/plugins/${loaderData?.skill?.plugin}/skills/${loaderData?.skill?.name}/`,
      },
    ],
    links: [
      {
        rel: 'canonical',
        href: `${basePath()}/${loaderData?.lang}/docs/plugins/${loaderData?.skill?.plugin}/skills/${loaderData?.skill?.name}/`,
      },
    ],
  }),
  component: AliasPage,
})

function AliasPage() {
  const { lang, skill }: any = Route.useLoaderData()
  const s = t(lang)
  const href = `${basePath()}/${lang}/docs/plugins/${skill.plugin}/skills/${skill.name}/`
  return (
    <section className="mx-auto max-w-measure px-16 py-48">
      <p className="font-mono text-small text-text-secondary">
        {s.redirecting} <a href={href}>{skill.plugin}/skills/{skill.name}</a>
      </p>
    </section>
  )
}
