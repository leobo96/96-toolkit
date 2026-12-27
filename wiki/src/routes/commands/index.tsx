import { createFileRoute, notFound } from '@tanstack/react-router'
import { CommandsWidget } from '../../modules/commands/widgets/CommandsWidget'
import { isLang, t, type Lang } from '../../modules/_shared/lib/i18n'

export const Route = createFileRoute('/$lang/docs/commands/')({
  loader: ({ params }) => {
    if (!isLang(params.lang)) throw notFound()
    return { lang: params.lang as Lang }
  },
  head: ({ loaderData }: any) => ({ meta: [{ title: `${t(loaderData?.lang ?? 'en').allCommands} — 96 Toolkit*` }] }),
  component: () => <CommandsWidget lang={Route.useLoaderData().lang} />,
})
