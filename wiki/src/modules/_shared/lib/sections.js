// Section rules for plugin pages. Pure and dependency-free: used by the
// generator (Node) and the routes (browser).
export const sectionOf = (skillName) => (skillName.startsWith('use-case-') ? 'guides' : 'reference')

// The four types of the Skills page, decided by the name.
export const kindOf = (skillName) =>
  skillName.startsWith('use-case-') ? 'use-case' : skillName.endsWith('-rules') ? 'rule' : skillName.endsWith('-port') ? 'port' : 'skill'

// The id of an icon's symbol in public/icons.svg.
export const iconId = (ref) => ref.replace(/[:.]/g, '-')

export const typeOf = (section) => (section === 'guides' ? 'how-to' : 'reference')

// The page a newcomer opens first in a plugin: its first guide (alphabetical),
// else the curated pick, else nothing. A pick that is not one of the plugin's
// skills is a data error, never silently ignored.
export function startHereFor(plugin, skillNames, picks) {
  const guides = skillNames.filter((n) => sectionOf(n) === 'guides').sort()
  if (guides.length) return guides[0]
  const pick = picks[plugin]
  if (!pick) return null
  if (!skillNames.includes(pick)) throw new Error(`startHere pick ${pick} is not a skill of ${plugin}`)
  return pick
}
