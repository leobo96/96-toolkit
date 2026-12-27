import { basePath } from '../data/data'
import { iconId } from '../lib/sections.js'

/** A glyph or logo from the generated sprite (content/icons.json), decorative. */
export function ContentIcon({ icon }: { icon: string }) {
  return (
    <svg width="24" height="24" fill="currentColor" aria-hidden="true" focusable="false">
      <use href={`${basePath()}/icons.svg#${iconId(icon)}`} />
    </svg>
  )
}
