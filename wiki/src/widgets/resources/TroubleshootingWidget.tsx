import { ResourcePage } from '../../widgets/docs/ResourcePage'
import { t, type Lang } from '../../shared/lib/i18n'

export function TroubleshootingWidget({ lang, html, r }: { lang: Lang; html: string; r: any }) {
  const s = t(lang)
  return <ResourcePage lang={lang} slug="troubleshooting" title={s.troubleshooting} chip={s.typeTroubleshooting} html={html} updated={r.updated} edit={r.edit} />
}
