import { Slab } from '@leobo96/design-system/src/layout/Slab/Slab'
import { Ast } from '../../_shared/ui/ui'
import { Typography } from '@leobo96/design-system/src/components/Typography'
import { InstallCommand } from '@leobo96/design-system/src/components/InstallCommand'
import { t, type Lang } from '../../_shared/lib/i18n'
import { MARKETPLACE_COMMAND, installCommand } from '../../_shared/lib/model'
import { basePath } from '../../_shared/data/data'

/* The quote stays as typed, in both languages. */
const ASK = '“we do not design if first we haven\'t checked design references with mobbin and refero”'
const SOURCE = 'https://github.com/leobo96/96-toolkit/pull/239'

/** The opening on the drafting field, then the dark chapter: how a request runs, and a real one. */
export function HomeHero({ lang }: { lang: Lang }) {
  const s = t(lang)
  const steps = [
    { title: s.sceneAskTitle, body: s.sceneAskBody },
    { title: s.sceneSkillTitle, body: s.sceneSkillBody },
    { title: s.sceneReviewTitle, body: s.sceneReviewBody },
    { title: s.sceneReportTitle, body: s.sceneReportBody },
  ]
  /* Each line carries the number of the step above that it belongs to. */
  const session = [
    ['01', 'you', ASK],
    ['01', 'route', s.sessionRoute],
    ['02', 'skill', s.sessionSkill],
    ['03', 'check', s.sessionCheck],
    ['03', 'fix', s.sessionFix],
    ['04', 'report', s.sessionReport],
  ]
  return (
    <>
      <section aria-labelledby="page-title" className="draft-field">
        <div className="mx-auto max-w-page px-32 py-section-y max-phone:px-16 tiny:px-8">
          <h1 id="page-title" tabIndex={-1} className="m-0 type-display">
            96 Toolkit<Ast />
          </h1>
          <p className="m-0 mt-32 max-w-measure type-aside text-accent-text-small">{s.lede}</p>
          <div className="mt-32 flex max-w-measure flex-col gap-24">
            <div className="flex min-w-0 flex-col gap-12">
              <InstallCommand command={MARKETPLACE_COMMAND} copyLabel={s.copy} copiedLabel={s.copied} />
              <InstallCommand command={installCommand('qa')} copyLabel={s.copy} copiedLabel={s.copied} />
            </div>
            <p className="m-0 flex flex-wrap items-center gap-24">
              <a
                href={`${basePath()}/${lang}/docs/`}
                className="inline-flex min-h-44 items-center rounded-8 bg-accent-fill px-16 text-text-on-accent no-underline"
              >
                <Typography preset="small" fontVariant="mono" tone="inherit" as="span">{s.homeCta}</Typography>
              </a>
              <a href="#jobs" className="inline-flex min-h-44 items-center">
                <Typography preset="small" fontVariant="mono" tone="inherit" as="span">{s.browseByJob}</Typography>
              </a>
            </p>
          </div>
        </div>
      </section>
      <Slab as="section" aria-labelledby="scene-title">
        <div className="mx-auto max-w-page px-32 py-section-y max-phone:px-16 tiny:px-8">
          <h2 id="scene-title" className="m-0 type-statement">{s.sceneTitle}</h2>
          <ol className="m-0 mt-64 grid list-none gap-x-32 p-0 md:grid-cols-2 xl:grid-cols-4">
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
          <figure className="m-0 mt-56 draft-frame bg-surface-page">
            <figcaption className="flex flex-wrap items-center justify-between gap-x-24 border-0 border-b border-solid border-border-subtle px-24 max-phone:px-16">
              <span className="py-12">
                <Typography preset="small" fontVariant="mono" as="span">{s.sessionTitle}</Typography>
              </span>
              <a href={SOURCE} className="inline-flex min-h-44 items-center">
                <Typography preset="small" fontVariant="mono" tone="inherit" as="span">{s.sessionSource} ↗</Typography>
              </a>
            </figcaption>
            <dl className="m-0 grid grid-cols-session items-baseline gap-x-16 gap-y-20 px-24 py-32 max-phone:px-16">
              {session.map(([step, who, text]) => (
                <div key={who} className="contents">
                  <dt className="contents">
                    <span className="text-text-secondary">
                      <Typography preset="small" fontVariant="mono" tone="inherit" as="span">{step}</Typography>
                    </span>
                    <span className="text-accent-text-small">
                      <Typography preset="small" fontVariant="mono" tone="inherit" as="span">{who}</Typography>
                    </span>
                  </dt>
                  <dd className="m-0">
                    {who === 'you' ? (
                      <Typography preset="jobTitle" italic as="span">{text}</Typography>
                    ) : (
                      <Typography preset={who === 'report' ? 'body' : 'small'} fontVariant={who === 'report' ? 'serif' : 'mono'} weight={who === 'report' ? 'semibold' : 'normal'} as="span">{text}</Typography>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </figure>
        </div>
      </Slab>
    </>
  )
}
