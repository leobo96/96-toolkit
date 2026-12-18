import { ResourcePage } from '../../_shared/ui/docs/ResourcePage'
import { t, type Lang } from '../../_shared/lib/i18n'

export function TroubleshootingWidget({ lang, html, r }: { lang: Lang; html: string; r: any }) {
  const s = t(lang)
  return <ResourcePage lang={lang} slug="troubleshooting" title={s.troubleshooting} chip={s.typeTroubleshooting} html={html} updated={r.updated} edit={r.edit} />
}
