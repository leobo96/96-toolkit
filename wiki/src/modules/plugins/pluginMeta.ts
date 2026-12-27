import { data, skillByName } from '../_shared/data/data'
import { t, type Lang } from '../_shared/lib/i18n'

/** "1 skill", "8 skills". */
export const counted = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`

/** What a plugin card says under its name: what it holds, or why it offers nothing. */
export function pluginMeta(lang: Lang, p: any): string {
  const s = t(lang)
  if (p.ownerOnly) return s.ownerShort
  if (p.hooks) return s.metaHooks
  if (data.commands.length && p.name === 'admin') return s.metaCommands
  if (p.skills.length && p.skills.every((n: string) => skillByName[n].kind === 'use-case')) return s.metaWorkflows
  return counted(p.skillCount, s.skillCountOne, s.skillsCount)
}
