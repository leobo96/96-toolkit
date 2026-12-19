// Sanitize generated HTML before injecting with dangerouslySetInnerHTML.
// Content is generated from the repo's own SKILL.md/agent/concept files, but a
// sanitization boundary is defense-in-depth against any future user-sourced content.
// Strips <script> tags, event handlers, javascript: URLs and style attributes
// that could execute code.
export function sanitizeHtml(html: string): string {
  return html
    // Remove <script>...</script> blocks
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    // Remove inline event handlers (onclick, onerror, onload, etc.)
    .replace(/\s(on\w+)\s*=\s*("[^"]*"|'[^']*'|\S+)/gi, '')
    // Remove javascript: URLs
    .replace(/\s(href|src|action|formaction)\s*=\s*"javascript:[^"]*"/gi, '')
    .replace(/\s(href|src|action|formaction)\s*=\s*'javascript:[^']*'/gi, '')
    .replace(/\s(href|src|action|formaction)\s*=\s*javascript:[^\s>]+/gi, '')
    // Remove style attributes (defense against CSS-based exfil)
    .replace(/\sstyle\s*=\s*("[^"]*"|'[^']*'|\S+)/gi, '')
}
