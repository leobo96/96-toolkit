import { Link } from '@tanstack/react-router'
import { useState, type ReactNode } from 'react'
import { t, type Lang } from '../lib/i18n'

export function Ast() {
  return <span className="ast">*</span>
}

// Paid marker: asterisk after the name, in every occurrence. It is text, so
// it survives copy-paste, screen readers and print. No piece is declared
// paid in the marketplace yet, so this renders nothing anywhere today.
export function PaidMark({ paid }: { paid?: boolean }) {
  return paid ? <Ast /> : null
}

export function Margin({ children }: { children: ReactNode }) {
  return <aside className="margin">{children}</aside>
}

export function Install({ command, lang }: { command: string; lang: Lang }) {
  const [copied, setCopied] = useState(false)
  const s = t(lang)
  return (
    <div className="install">
      <span className="prompt">$</span>
      <code>{command}</code>
      <button
        type="button"
        aria-live="polite"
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
        <PaidMark paid={plugin.paid} />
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
