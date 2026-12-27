import { Card } from '@leobo96/design-system/src/components/Card'
import { FallbackNote } from '@leobo96/design-system/src/components/FallbackNote'
import { InstallCommand } from '@leobo96/design-system/src/components/InstallCommand'
import { Typography } from '@leobo96/design-system/src/components/Typography'
import { data } from '../../_shared/data/data'
import { t, type Lang } from '../../_shared/lib/i18n'
import { MARKETPLACE_COMMAND, installCommand, shortName } from '../../_shared/lib/model'
import { Block } from '../../_shared/ui/Heading'
import { ContentIcon } from '../../_shared/ui/ContentIcon'
import { DocsPage } from '../../_shared/ui/DocsPage'
import { skillHref } from '../../skills/widgets/SkillCard'

export function GetStartedWidget({ lang, p, skill }: { lang: Lang; p: any; skill: any }) {
  const s = t(lang)
  return (
    <DocsPage
      lang={lang}
      row={`docs/plugins/${p.name}/`}
      section={s.navPlugins}
      crumbs={[{ title: s.navPlugins, href: 'docs/plugins/' }, { title: shortName(p), href: `docs/plugins/${p.name}/` }]}
      title={`${s.groupGetStarted}: ${p.displayName}`}
      edit=".claude-plugin/marketplace.json"
      headings={[{ id: 'install', title: s.install }, { id: 'first', title: s.startHereCard }]}
    >
      {lang === 'it' ? <FallbackNote text={s.fallback} /> : null}
      <Block id="install" title={s.install}>
        {p.ownerOnly ? (
          <Typography preset="body" as="p">{s.noInstallOwner}</Typography>
        ) : (
          <div className="flex flex-col gap-12">
            {[MARKETPLACE_COMMAND, installCommand(p.name)].map((command) => (
              <InstallCommand key={command} command={command} copyLabel={s.copy} copiedLabel={s.copied} failedLabel={s.copyFailed} />
            ))}
          </div>
        )}
      </Block>
      <Block id="first" title={s.startHereCard}>
        <Card
          title={skill.name}
          titleStyle="mono"
          href={skillHref(lang, skill)}
          icon={<ContentIcon icon={data.icons.skills[skill.name]} />}
          line={skill.description}
        />
      </Block>
    </DocsPage>
  )
}
