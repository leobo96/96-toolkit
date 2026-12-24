import { DocsPageLayout } from '@leobo96/design-system/src/layout/DocsPageLayout/DocsPageLayout'
import { FallbackNote } from '@leobo96/design-system/src/components/FallbackNote'
import { InstallCommand } from '@leobo96/design-system/src/components/InstallCommand'
import { LinkList } from '@leobo96/design-system/src/components/LinkList'
import { DataList } from '@leobo96/design-system/src/components/DataList'
import { Typography } from '@leobo96/design-system/src/components/Typography'
import { agents, basePath } from '../../_shared/data/data'
import { t, type Lang } from '../../_shared/lib/i18n'
import { Prose } from '../../_shared/ui/Prose'
import { docsSidebar, installCommand } from '../../_shared/lib/model'
import { prevNext } from '../../_shared/lib/sidebar.js'

export function SkillDetailWidget({ lang, skill, html, plugin, s }: { lang: Lang; skill: any; html: string; plugin: any; s: ReturnType<typeof t> }) {
  const isGuide = skill.type === 'how-to'
  const siblings = plugin.sections[skill.section === 'guides' ? 'guides' : 'reference'].slice().sort()
  const at = siblings.indexOf(skill.name)
  const related = siblings.length > 1 ? [1, 2, 3].map((n: number) => siblings[(at + n) % siblings.length]).filter((n: string, i: number, a: string[]) => n !== skill.name && a.indexOf(n) === i).slice(0, 3) : []
  const usedBy = agents.filter((a: any) => a.preloaded.some((x: any) => x.name === skill.name))
  // An input that only repeats the argument line says nothing new.
  const inputs = skill.inputs.filter((i: any) => i.description || i.name !== skill.argumentHint)
  const headings = [
    { id: 'when-to-use', title: s.whenToUse },
    { id: isGuide ? 'how-to-invoke' : 'identifier', title: isGuide ? s.howToInvoke : s.identifier },
    ...(inputs.length ? [{ id: 'inputs', title: s.inputsTitle }] : []),
    ...(skill.outputs.length ? [{ id: 'outputs', title: s.outputsTitle }] : []),
    ...(related.length ? [{ id: 'related', title: s.relatedTitle }] : []),
    { id: 'used-by', title: s.usedBy },
    { id: 'details', title: s.detailsTitle },
  ]
  const sectionLabel = skill.section === 'guides' ? s.groupGuides : s.groupReference

  return (
    <DocsPageLayout
      lang={lang}
      sidebar={docsSidebar(plugin)}
      href={`docs/plugins/${skill.plugin}/skills/${skill.name}/`}
      crumbs={[
        { title: s.navPlugins, href: 'docs/plugins/' },
        { title: plugin.displayName, href: `docs/plugins/${skill.plugin}/` },
        { title: sectionLabel },
        { title: skill.name },
      ]}
      type={isGuide ? s.typeHowTo : s.typeReference}
      guide={isGuide}
      where={[[s.whereLabelPlugin, skill.plugin], [s.whereLabelSection, sectionLabel], [s.whereLabelType, isGuide ? s.typeHowTo : s.typeReference]]}
      title={skill.name}
      mono
      updated={skill.updated}
      edit={skill.edit}
      editBase="https://github.com/leobo96/96-toolkit/edit/main/"
      t={t}
      basePath={basePath}
      prevNext={prevNext}
      headings={headings}
    >
      {lang === 'it' ? <FallbackNote text={s.fallback} /> : null}
      <section className="flex flex-col gap-24">
        <Typography preset="jobTitle" weight="semibold" as="h2" id="when-to-use">{s.whenToUse}</Typography>
        <Typography preset="body" tone="secondary">{skill.description.replace(/`/g, '')}</Typography>
        {skill.intents.length ? (
          <Typography preset="small" fontVariant="mono" tone="secondary" as="p">
            {s.intents}: {skill.intents.slice(0, 6).join(' · ')}
          </Typography>
        ) : null}
      </section>
      {isGuide ? (
        <section className="flex flex-col gap-24">
          <Typography preset="jobTitle" weight="semibold" as="h2" id="how-to-invoke">{s.howToInvoke}</Typography>
          {plugin.ownerOnly ? null : <InstallCommand command={installCommand(skill.plugin)} copyLabel={s.copy} copiedLabel={s.copied} />}
          <p>
            <code className="font-mono text-regular">{skill.plugin}:{skill.name}</code>{' '}
            <Typography preset="small" fontVariant="mono" tone="secondary" as="span">
              ({skill.invocable === 'user' ? s.byUser : s.byAgent})
            </Typography>
          </p>
          {skill.argumentHint && !inputs.some((i: any) => i.name === 'argument') ? (
            <Typography preset="small" fontVariant="mono" tone="secondary" as="p">
              {s.argument}: {skill.argumentHint}
            </Typography>
          ) : null}
        </section>
      ) : (
        <section className="flex flex-col gap-24">
          <Typography preset="jobTitle" weight="semibold" as="h2" id="identifier">{s.identifier}</Typography>
          <InstallCommand command={`${skill.plugin}:${skill.name}`} prompt="" copyLabel={s.copy} copiedLabel={s.copied} />
          {skill.argumentHint && !inputs.some((i: any) => i.name === 'argument') ? (
            <Typography preset="small" fontVariant="mono" tone="secondary" as="p">
              {s.argument}: {skill.argumentHint}
            </Typography>
          ) : null}
          {plugin.sections.startHere ? (
            <p>
              <a href={`${basePath()}/${lang}/docs/plugins/${skill.plugin}/get-started/`}>
                {s.seeGetStarted}
              </a>
            </p>
          ) : null}
        </section>
      )}
      {inputs.length ? (
        <section className="flex flex-col gap-24">
          <Typography preset="jobTitle" weight="semibold" as="h2" id="inputs">{s.inputsTitle}</Typography>
          <DataList
            items={inputs.map((i: any) => ({
              label: i.name,
              value: i.description ?? '',
            }))}
          />
        </section>
      ) : null}
      {skill.outputs.length ? (
        <section className="flex flex-col gap-24">
          <Typography preset="jobTitle" weight="semibold" as="h2" id="outputs">{s.outputsTitle}</Typography>
          <DataList
            items={skill.outputs.map((o: any) => ({
              label: o.name,
              value: o.description ?? '',
            }))}
          />
        </section>
      ) : null}
      {related.length ? (
        <section className="flex flex-col gap-24">
          <Typography preset="jobTitle" weight="semibold" as="h2" id="related">{s.relatedTitle}</Typography>
          <LinkList
            variant="tight"
            items={related.map((n: string) => ({
              href: `${basePath()}/${lang}/docs/plugins/${skill.plugin}/skills/${n}/`,
              label: n,
              titleClassName: 'font-mono text-regular',
            }))}
          />
        </section>
      ) : null}
      <section className="flex flex-col gap-24">
        <Typography preset="jobTitle" weight="semibold" as="h2" id="used-by">{s.usedBy}</Typography>
        {usedBy.length ? (
          <LinkList
            variant="tight"
            items={usedBy.map((a: any) => ({
              href: `${basePath()}/${lang}/docs/agents/${a.name}/`,
              label: a.name,
              titleClassName: 'font-mono text-regular',
              meta: a.plugin,
            }))}
          />
        ) : (
          <Typography preset="body" tone="secondary">{s.noAgentPreloads}</Typography>
        )}
      </section>
      <section className="flex flex-col gap-24">
        <Typography preset="jobTitle" weight="semibold" as="h2" id="details">{s.detailsTitle}</Typography>
        <div className="prose-nested">
          <Prose html={html} copy={s.copy} copied={s.copied} />
        </div>
      </section>
    </DocsPageLayout>
  )
}
