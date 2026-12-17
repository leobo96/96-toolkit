import { useState, type ReactNode } from 'react'
import { basePath } from '../lib/data'
import { t, type Lang } from '../lib/i18n'

export function Ast() {
  return <span className="text-vivid-once">*</span>
}

// Removed in Task 10 with the last legacy routes.
export function Margin({ children }: { children?: ReactNode }) {
  return <aside>{children}</aside>
}

export function Install({ command, lang }: { command: string; lang: Lang }) {
  const [copied, setCopied] = useState(false)
  const s = t(lang)
  return (
    <div className="flex items-center gap-12 overflow-x-auto border border-border-subtle bg-surface-card px-16 py-12">
      <span className="font-mono text-text-secondary" aria-hidden="true">$</span>
      <code className="font-mono text-14 whitespace-nowrap text-text-primary">{command}</code>
      <button
        type="button"
        aria-live="polite"
        className="ml-auto min-h-44 shrink-0 rounded-2 border border-border-subtle px-12 font-mono text-13 text-text-primary"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(command)
            setCopied(true)
            setTimeout(() => setCopied(false), 1400)
          } catch {}
        }}
      >
        {copied ? s.copied : s.copy}
      </button>
    </div>
  )
}

export function PluginRow({ lang, plugin }: { lang: Lang; plugin: any }) {
  const s = t(lang)
  return (
    <li>
      <a
        href={`${basePath()}/${lang}/plugins/${plugin.name}/`}
        className="flex min-h-44 flex-col gap-4 border-b border-border-subtle py-12 text-text-primary no-underline phone:flex-row phone:items-baseline phone:gap-16"
      >
        <span className="shrink-0 font-serif text-entryTitleCompact phone:w-sidebar">{plugin.displayName}</span>
        <span className="flex-1 text-text-secondary">{plugin.description}</span>
        <span className="shrink-0 font-mono text-13 text-text-secondary">
          {plugin.ownerOnly ? `owner · ${s.listedNotOffered}` : `${plugin.skillCount} ${s.skillsCount}`}
        </span>
      </a>
    </li>
  )
}

export function SkillRow({ lang, skill }: { lang: Lang; skill: any }) {
  return (
    <li>
      <a
        href={`${basePath()}/${lang}/plugins/${skill.plugin}/skills/${skill.name}/`}
        className="flex min-h-44 flex-col gap-4 border-b border-border-subtle py-12 text-text-primary no-underline phone:flex-row phone:items-baseline phone:gap-16"
      >
        <span className="shrink-0 font-mono text-14 break-words phone:w-sidebar">{skill.name}</span>
        <span className="flex-1 text-text-secondary">{skill.description}</span>
        <span className="shrink-0 font-mono text-13 text-text-secondary">{skill.plugin}</span>
      </a>
    </li>
  )
}

export function FallbackNote({ lang }: { lang: Lang }) {
  if (lang !== 'it') return null
  return <p className="border-l-2 border-accent-text-small px-12 py-8 font-mono text-13 text-text-secondary">{t(lang).fallback}</p>
}
