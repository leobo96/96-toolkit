import { ResourcePage } from './ResourcePage'
import { t, type Lang } from '../../_shared/lib/i18n'

export function TroubleshootingWidget({ lang, html, r }: { lang: Lang; html: string; r: any }) {
  return <ResourcePage lang={lang} slug="troubleshooting" title={t(lang).troubleshooting} html={html} edit={r.edit} />
}
