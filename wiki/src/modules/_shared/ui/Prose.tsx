import { InstallCommand } from '@leobo96/design-system/src/components/InstallCommand'
import { sanitizeHtml } from '../lib/sanitize'

const unescape = (s: string) =>
  s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&')

/** Generated markdown; a block of command lines renders as commands with copy. */
export function Prose({ html, copy, copied, failed }: { html: string; copy: string; copied: string; failed: string }) {
  // With one capture group, split() alternates markup and command text.
  const parts = html.split(/<pre><code>((?:(?:claude|npm|pnpm|git|node|bash) [^\n<]*\n?)+)<\/code><\/pre>/)
  return (
    <div className="flex flex-col gap-16">
      {parts.map((part, i) =>
        i % 2 ? (
          <div key={i} className="flex flex-col gap-8">
            {part.trim().split('\n').map((line, n) => (
              <InstallCommand key={n} command={unescape(line)} copyLabel={copy} copiedLabel={copied} failedLabel={failed} />
            ))}
          </div>
        ) : part.trim() ? (
          <div key={i} className="prose-doc" dangerouslySetInnerHTML={{ __html: sanitizeHtml(part) }} />
        ) : null,
      )}
    </div>
  )
}
