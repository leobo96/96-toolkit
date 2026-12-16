import { createFileRoute, notFound } from '@tanstack/react-router'
import { Margin } from '../../../components/ui'
import { basePath, skillByName } from '../../../lib/data'
import { isLang, t, type Lang } from '../../../lib/i18n'

// Flat alias /<lang>/skills/<skill>/ -> canonical nested
// /<lang>/plugins/<plugin>/skills/<skill>/ (ownership and any future paid
// marker stay visible in the canonical URL). Static redirect page: GitHub
// Pages has no server redirects.
export const Route = createFileRoute('/$lang/skills/$skill')({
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
        content: `0; url=${basePath()}/${loaderData?.lang}/plugins/${loaderData?.skill?.plugin}/skills/${loaderData?.skill?.name}/`,
      },
    ],
    links: [
      {
        rel: 'canonical',
        href: `${basePath()}/${loaderData?.lang}/plugins/${loaderData?.skill?.plugin}/skills/${loaderData?.skill?.name}/`,
      },
    ],
  }),
  component: AliasPage,
})

function AliasPage() {
  const { lang, skill }: any = Route.useLoaderData()
  const s = t(lang)
  const href = `${basePath()}/${lang}/plugins/${skill.plugin}/skills/${skill.name}/`
  return (
    <main className="page">
      <Margin />
      <section>
        <p className="note">
          {s.redirecting} <a href={href}>{skill.plugin}/skills/{skill.name}</a>
        </p>
      </section>
    </main>
  )
}
