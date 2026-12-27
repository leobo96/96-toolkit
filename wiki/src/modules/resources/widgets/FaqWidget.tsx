import { ResourcePage } from './ResourcePage'
import { t, type Lang } from '../../_shared/lib/i18n'

export function FaqWidget({ lang, html, r }: { lang: Lang; html: string; r: any }) {
  return <ResourcePage lang={lang} slug="faq" title={t(lang).faq} html={html} edit={r.edit} />
}
