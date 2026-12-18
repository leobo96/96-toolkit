import { useState } from 'react'
import { basePath } from '../data/data'
import { t, type Lang } from '../lib/i18n'
import { Button } from '@leobo96/design-system/src/components/Button'
import { LinkRow } from '@leobo96/design-system/src/components/LinkRow'
import { Typography } from '@leobo96/design-system/src/components/Typography'

export function Ast() {
  return <span className="text-vivid-once">*</span>
}

export function Install({ command, lang }: { command: string; lang: Lang }) {
  const [copied, setCopied] = useState(false)
  const s = t(lang)
  return (
    <div className="flex items-center gap-12 overflow-x-auto border border-border-subtle bg-surface-card px-16 py-12">
      <Typography preset="controlLabel" as="span" aria-hidden="true">
        $
      </Typography>
      <code className="font-mono text-14 whitespace-nowrap text-text-primary">{command}</code>
      <Button
        aria-live="polite"
        className="ml-auto shrink-0"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(command)
            setCopied(true)
            setTimeout(() => setCopied(false), 1400)
          } catch {}
        }}
      >
        {copied ? s.copied : s.copy}
      </Button>
    </div>
  )
}

export function PluginRow({ lang, plugin }: { lang: Lang; plugin: any }) {
  const s = t(lang)
  return (
    <li>
      <LinkRow
        href={`${basePath()}/${lang}/plugins/${plugin.name}/`}
        title={plugin.displayName}
        description={plugin.description}
        meta={plugin.ownerOnly ? `owner · ${s.listedNotOffered}` : `${plugin.skillCount} ${s.skillsCount}`}
        titleClassName="font-serif text-entryTitleCompact phone:w-sidebar"
        descriptionClassName="text-text-secondary"
        metaClassName="font-mono text-13 text-text-secondary"
      />
    </li>
  )
}

export function SkillRow({ lang, skill }: { lang: Lang; skill: any }) {
  return (
    <li>
      <LinkRow
        href={`${basePath()}/${lang}/plugins/${skill.plugin}/skills/${skill.name}/`}
        title={skill.name}
        description={skill.description}
        meta={skill.plugin}
        titleClassName="font-mono text-14 break-words phone:w-sidebar"
        descriptionClassName="text-text-secondary"
        metaClassName="font-mono text-13 text-text-secondary"
      />
    </li>
  )
}

export function FallbackNote({ lang }: { lang: Lang }) {
  if (lang !== 'it') return null
  return (
    <div className="border-l-2 border-accent-text-small px-12 py-8">
      <Typography preset="controlLabel">{t(lang).fallback}</Typography>
    </div>
  )
}
