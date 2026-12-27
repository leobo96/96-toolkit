import { basePath } from '../data/data'
import { iconId } from '../lib/sections.js'

/** A glyph or logo from the generated sprite (content/icons.json), decorative. */
export function ContentIcon({ icon }: { icon: string }) {
  const logo = icon.startsWith('logo:')
  const glyph = (
    <svg width="24" height="24" fill="currentColor" aria-hidden="true" focusable="false" className={logo ? 'dark:invert' : undefined}>
      <use href={`${basePath()}/icons.svg#${iconId(icon)}`} />
    </svg>
  )
  // A logo is a dark mark: on the dark theme it is inverted, then lifted. The
  // lift sits on a wrapper because one filter list applies it before the invert.
  return logo ? <span className="flex dark:brightness-150">{glyph}</span> : glyph
}
