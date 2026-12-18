import { createFileRoute, notFound } from '@tanstack/react-router'
import { PluginsListWidget } from '../../widgets/plugins/PluginsListWidget'
import { data, pluginByName } from '../../shared/data/data'
import { isLang, type Lang } from '../../shared/lib/i18n'

export const Route = createFileRoute('/$lang/plugins/')({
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
