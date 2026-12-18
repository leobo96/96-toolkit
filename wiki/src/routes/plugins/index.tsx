import { createFileRoute, notFound } from '@tanstack/react-router'
import { PluginDetailWidget } from '../../modules/plugins/widgets/PluginDetailWidget'
import { Typography } from '@leobo96/design-system/src/components/Typography'
import { basePath, data as wikiData, pluginByName } from '../../modules/_shared/data/data'
import { isLang, t, type Lang } from '../../modules/_shared/lib/i18n'
import { installCommand } from '../../modules/_shared/lib/model'

export const Route = createFileRoute('/$lang/plugins/$plugin/')({
  loader: ({ params }) => {
    if (!isLang(params.lang)) throw notFound()
    const plugin = pluginByName[params.plugin]
    if (!plugin) {
      const renames: Record<string, string> = wikiData.oldPluginRenames || {}
      const target = renames[params.plugin]
      if (!target) throw notFound()
      return { lang: params.lang as Lang, redirectTo: target }
    }
    return { lang: params.lang as Lang, plugin }
  },
  head: ({ loaderData }: any) => ({
    meta: [
      { title: loaderData?.plugin ? `${loaderData.plugin.displayName} — 96 Toolkit*` : '96 Toolkit*' },
      ...(loaderData?.redirectTo ? [{ httpEquiv: 'refresh', content: `0; url=${basePath()}/${loaderData.lang}/plugins/${loaderData.redirectTo}/` }] : []),
    ],
  }),
  component: () => {
    const data: any = Route.useLoaderData()
    const lang: Lang = data.lang
    const s = t(lang)
    if (data.redirectTo) {
      const href = `${basePath()}/${lang}/plugins/${data.redirectTo}/`
      return (
        <section className="mx-auto max-w-measure px-16 py-48">
          <Typography preset="controlLabel" as="p">
            {s.redirecting} <a href={href}>{data.redirectTo}@96-toolkit</a>
          </Typography>
        </section>
      )
    }
    const p = data.plugin
    return <PluginDetailWidget lang={lang} p={p} s={s} basePath={basePath} langCode={lang} />
  },
})
