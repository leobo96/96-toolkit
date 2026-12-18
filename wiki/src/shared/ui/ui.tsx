import { useState } from 'react'
import { basePath } from '../data/data'
import { t, type Lang } from '../lib/i18n'
import { Button } from '@leobo96/design-system/src/components/Button'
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

export function FallbackNote({ lang }: { lang: Lang }) {
  if (lang !== 'it') return null
  return (
    <div className="border-l-2 border-accent-text-small px-12 py-8">
      <Typography preset="controlLabel">{t(lang).fallback}</Typography>
    </div>
  )
}
