import { data, pluginByName } from '../data/data'
import { t, type Lang } from './i18n'
// @ts-ignore plain-JS module shared with the Node tests
import { searchEntries } from './search.js'

/** The palette prints `plugin · type`: give it names a reader knows. A plugin hit keeps its type, which the palette reads. */
export const paletteSearch = (lang: Lang) => (entries: any[], query: string, limit?: number) => {
  const s = t(lang)
  const kinds: Record<string, string> = {
    'use-case': s.kindUseCase, skill: s.kindSkill, rule: s.kindRule, port: s.kindPort,
    agent: s.kindAgent, concept: s.kindConcept, command: s.kindCommand,
  }
  return searchEntries(entries, query, limit).map((hit: any) => ({
    ...hit,
    plugin: hit.type === 'plugin' ? undefined : pluginByName[hit.plugin]?.displayName,
    type: hit.type === 'plugin' ? hit.type : kinds[hit.kind ?? hit.type],
    icon: iconOf(hit),
  }))
}

function iconOf(hit: any): string {
  const { skills, agents, plugins, concepts } = data.icons
  if (hit.type === 'command') return skills[`use-case-${hit.name}`]
  return { skill: skills, agent: agents, plugin: plugins, concept: concepts }[hit.type as 'skill']?.[hit.name] ?? ''
}
