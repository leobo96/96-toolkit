import { CardGrid } from '@leobo96/design-system/src/components/CardGrid'
import { Typography } from '@leobo96/design-system/src/components/Typography'
import { data, skillByName } from '../../_shared/data/data'
import { t, type Lang } from '../../_shared/lib/i18n'
import { DocsPage } from '../../_shared/ui/DocsPage'
import { skillCard } from '../../skills/widgets/SkillCard'

export function CommandsWidget({ lang }: { lang: Lang }) {
  const s = t(lang)
  return (
    <DocsPage
      lang={lang}
      row="docs/commands/"
      section={s.navReference}
      crumbs={[{ title: s.navReference }, { title: s.allCommands }]}
      title={s.allCommands}
      edit="plugins/admin/plugin.json"
    >
      <div className="flex flex-col gap-24">
        <Typography preset="body" as="p">
          {s.commandsLedeStart} <code className="font-mono text-regular">/admin:</code> {s.commandsLedeEnd}
        </Typography>
        {lang === 'it' ? <Typography preset="small" fontVariant="mono" tone="secondary" as="p">{s.dataInEnglish}</Typography> : null}
        <CardGrid columns={2}>
          {data.commands.map((c: any) => skillCard(lang, skillByName[c.useCase], { name: c.name, withPlugin: true, startHere: false }))}
        </CardGrid>
      </div>
    </DocsPage>
  )
}
