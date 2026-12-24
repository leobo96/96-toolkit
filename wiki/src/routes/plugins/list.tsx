import { createFileRoute, notFound } from '@tanstack/react-router'
import { PluginsListWidget } from '../../modules/plugins/widgets/PluginsListWidget'
import { data, pluginByName } from '../../modules/_shared/data/data'
import { isLang, type Lang } from '../../modules/_shared/lib/i18n'

export const Route = createFileRoute('/$lang/docs/plugins/')({
  loader: ({ params }) => {
    if (!isLang(params.lang)) throw notFound()
    return { lang: params.lang as Lang }
  },
  head: () => ({ meta: [{ title: 'Plugins — 96 Toolkit*' }] }),
  component: () => {
    const { lang } = Route.useLoaderData()
    return <PluginsListWidget lang={lang} data={data} pluginByName={pluginByName} />
  },
})
