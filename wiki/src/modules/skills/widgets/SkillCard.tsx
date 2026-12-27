import { Card } from '@leobo96/design-system/src/components/Card'
import { basePath, data, pluginByName } from '../../_shared/data/data'
import { t, type Lang } from '../../_shared/lib/i18n'
import { ContentIcon } from '../../_shared/ui/ContentIcon'

export const skillHref = (lang: Lang, skill: { plugin: string; name: string }) =>
  `${basePath()}/${lang}/docs/plugins/${skill.plugin}/skills/${skill.name}/`

/** The plugin a piece lives in, with "owner only" where it is not offered. */
export const ownerLabel = (lang: Lang, plugin: string) =>
  pluginByName[plugin].ownerOnly ? `${pluginByName[plugin].displayName} · ${t(lang).ownerShort}` : pluginByName[plugin].displayName

/** A card that opens a skill. `name` differs from the skill's for a command. */
export function skillCard(lang: Lang, skill: any, { name = skill.name, withPlugin = false, startHere = skill.startHere } = {}) {
  return (
    <Card
      key={name}
      title={name}
      titleStyle="mono"
      href={skillHref(lang, skill)}
      icon={<ContentIcon icon={data.icons.skills[skill.name]} />}
      tag={startHere ? t(lang).startHere : undefined}
      meta={withPlugin ? ownerLabel(lang, skill.plugin) : undefined}
    />
  )
}
