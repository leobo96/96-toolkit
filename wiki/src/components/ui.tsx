import { Link } from '@tanstack/react-router'
import { useState, type ReactNode } from 'react'
import { t, type Lang } from '../lib/i18n'

export function Ast() {
  return <span className="text-vivid-once">*</span>
}

export function Margin({ children }: { children: ReactNode }) {
  return <aside className="margin">{children}</aside>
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
  const tag = plugin.ownerOnly
    ? 'owner'
    : `${plugin.kind === 'enforced' ? 'infra' : plugin.kind} · ${plugin.skillCount} ${s.skills.toLowerCase()}`
  return (
    <li>
      <span className="n">{plugin.n}</span>
      <Link
        className="name"
        to="/$lang/plugins/$plugin"
        params={{ lang, plugin: plugin.name }}
      >
        {plugin.displayName}
      </Link>
      <span className="id">{plugin.name}@96-toolkit</span>
      <span className="desc">{plugin.description}</span>
      <span className="tag">{tag}</span>
    </li>
  )
}

export function SkillRow({ lang, skill, n }: { lang: Lang; skill: any; n?: string }) {
  return (
    <li>
      {n ? <span className="n">{n}</span> : null}
      <Link
        className="name mono"
        to="/$lang/plugins/$plugin/skills/$skill"
        params={{ lang, plugin: skill.plugin, skill: skill.name }}
      >
        {skill.name}
      </Link>
      <span className="desc keep">{skill.description}</span>
      <span className="tag">
        {skill.plugin} · {skill.invocable === 'user' ? 'user' : 'agent'}
      </span>
    </li>
  )
}

export function FallbackNote({ lang }: { lang: Lang }) {
  if (lang !== 'it') return null
  return <p className="fallback">{t(lang).fallback}</p>
}
