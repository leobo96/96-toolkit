import type { Lang } from './i18n'

// Curated labels from content/en/sections.json, translated by key; an unknown
// key falls back to the English text (new groups/jobs never break the page).
const itCurated: Record<string, string> = {
  build: 'Sviluppo',
  'quality-and-security': 'Qualità e sicurezza',
  'ship-and-operate': 'Rilascio e operatività',
  design: 'Design',
  'product-and-docs': 'Prodotto e documentazione',
  foundations: 'Fondamenta',
  'Ship work under one umbrella PR': 'Rilascia il lavoro con una PR ombrello',
  'Fix a bug': 'Correggi un bug',
  'Triage production errors': 'Analizza gli errori di produzione',
  'Build a new feature': 'Costruisci una nuova funzionalità',
  'Write documentation': 'Scrivi la documentazione',
  'Turn an idea into a PRD': 'Trasforma un’idea in un PRD',
  'Refresh a UI': 'Rinnova una UI',
  'Connect an outside tool (tracker, error monitor, Slack)': 'Collega uno strumento esterno (tracker, error monitor, Slack)',
}
export const curated = (lang: Lang, key: string, fallback: string) =>
  lang === 'it' ? itCurated[key] || fallback : fallback
