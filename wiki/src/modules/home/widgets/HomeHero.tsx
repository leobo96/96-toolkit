import { InstallCommand } from '@leobo96/design-system/src/components/InstallCommand'
import { Typography } from '@leobo96/design-system/src/components/Typography'
import { Slab } from '@leobo96/design-system/src/layout/Slab/Slab'
import { basePath } from '../../_shared/data/data'
import { t, type Lang } from '../../_shared/lib/i18n'
import { MARKETPLACE_COMMAND, installCommand } from '../../_shared/lib/model'
import { Ast } from '../../_shared/ui/ui'

/** The opening on the drafting field, then the inverse block: how a request runs. */
export function HomeHero({ lang }: { lang: Lang }) {
  const s = t(lang)
  const steps = [
    { title: s.sceneAskTitle, body: s.sceneAskBody },
    { title: s.sceneSkillTitle, body: s.sceneSkillBody },
    { title: s.sceneReviewTitle, body: s.sceneReviewBody },
    { title: s.sceneReportTitle, body: s.sceneReportBody },
  ]
  const install = (command: string) => (
    <InstallCommand command={command} copyLabel={s.copy} copiedLabel={s.copied} failedLabel={s.copyFailed} />
  )
  return (
    <>
      {/* On a phone the field runs to both edges of the column. */}
      <section aria-labelledby="page-title" className="draft-field -mx-20 px-20 py-section-y phone:-mx-32 phone:px-32 rail:mx-0 rail:px-0">
        <h1 id="page-title" tabIndex={-1} className="m-0 type-display">
          96 Toolkit<Ast />
        </h1>
        <p className="m-0 mt-24 type-aside text-text-primary">{s.lede}</p>
        <div className="mt-32 flex max-w-measure flex-col items-start gap-12">
          <div className="w-full min-w-0">{install(MARKETPLACE_COMMAND)}</div>
          <Typography preset="small" fontVariant="mono" tone="secondary" as="p">{s.installNext}</Typography>
          <div className="w-full min-w-0">{install(installCommand('qa'))}</div>
          <a href={`${basePath()}/${lang}/docs/`} className="inline-flex min-h-44 items-center">
            <Typography preset="small" fontVariant="mono" tone="inherit" as="span">{s.homeCta}</Typography>
          </a>
          <a href="#jobs" className="inline-flex min-h-44 items-center">
            <Typography preset="small" fontVariant="mono" tone="inherit" as="span">{s.browseByJob}</Typography>
          </a>
        </div>
      </section>
      <Slab as="section" aria-labelledby="scene-title">
        <div className="px-20 py-48 phone:px-40">
          <h2 id="scene-title" className="m-0 type-statement">{s.sceneTitle}</h2>
          <ol className="m-0 mt-48 grid list-none gap-x-32 p-0 phone:grid-cols-2">
            {steps.map((step, n) => (
              <li key={step.title} className="flex flex-col gap-8 border-0 border-t border-solid border-border-subtle py-20">
                <span className="text-accent-text-small">
                  <Typography preset="small" fontVariant="mono" tone="inherit" as="span">{String(n + 1).padStart(2, '0')}</Typography>
                </span>
                <Typography preset="jobTitle" weight="semibold" as="h3">{step.title}</Typography>
                <Typography preset="body" tone="secondary" as="p">{step.body}</Typography>
              </li>
            ))}
          </ol>
        </div>
      </Slab>
    </>
  )
}
