import { Card } from '@leobo96/design-system/src/components/Card'
import { basePath, data } from '../_shared/data/data'
import { pluginSummary } from '../_shared/lib/curated'
import type { Lang } from '../_shared/lib/i18n'
import { ContentIcon } from '../_shared/ui/ContentIcon'
import { pluginMeta } from './pluginMeta'

export function pluginCard(lang: Lang, p: any, { summary = false } = {}) {
  return (
    <Card
      key={p.name}
      title={p.displayName}
      href={`${basePath()}/${lang}/docs/plugins/${p.name}/`}
      icon={<ContentIcon icon={data.icons.plugins[p.name]} />}
      line={summary ? pluginSummary(lang, p.name, p.description) : undefined}
      meta={pluginMeta(lang, p)}
    />
  )
}
