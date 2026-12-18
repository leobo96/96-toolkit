import { createFileRoute, notFound } from '@tanstack/react-router'
import { HomeWidget } from '../widgets/HomeWidget'
import { data, pluginByName } from '../../modules/shared/data/data'
import { isLang, type Lang } from '../../modules/shared/lib/i18n'

export const Route = createFileRoute('/$lang/')({
  loader: ({ params }) => {
    if (!isLang(params.lang)) throw notFound()
    return { lang: params.lang as Lang }
  },
  head: () => ({ meta: [{ title: '96 Toolkit* — wiki' }] }),
  component: () => {
    const { lang } = Route.useLoaderData()
    return <HomeWidget lang={lang} data={data} pluginByName={pluginByName} />
  },
})
