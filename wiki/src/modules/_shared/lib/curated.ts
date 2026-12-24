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

/** One plain sentence per plugin for the home; the plugin pages keep the full
 * description. A plugin without one shows that description instead. */
const summaries: Record<string, Record<Lang, string>> = {
  'admin': { en: 'The commands you type, each one opening the plugin that does the work.', it: 'I comandi che scrivi: ognuno apre il plugin che fa il lavoro.' },
  'copywriting': { en: 'Writes site copy and work notes, then has a second agent review them.', it: 'Scrive testi per il sito e note di lavoro, poi un secondo agente li rivede.' },
  'delivery': { en: 'Workflows that take a fix or a feature to a verified change.', it: 'Workflow che portano un fix o una funzionalità a una modifica verificata.' },
  'dev-ex': { en: 'Keeps a codebase healthy and the toolkit itself in order.', it: 'Tiene in salute il codice e in ordine il toolkit stesso.' },
  'documentation': { en: 'Writes and keeps documentation and wikis from their sources.', it: 'Scrive e mantiene documentazione e wiki a partire dalle fonti.' },
  'engineering': { en: 'How backend and frontend code gets written and reviewed.', it: 'Come si scrive e si rivede il codice backend e frontend.' },
  'guard': { en: 'Hooks and lint rules that stop mistakes before they happen.', it: 'Hook e regole di lint che fermano gli errori prima che succedano.' },
  'integrations': { en: 'Connects agents to outside tools: tracker, error monitor, support and analytics.', it: 'Collega gli agenti a strumenti esterni: tracker, error monitor, supporto e analytics.' },
  'management': { en: 'Sizes a request and hands it to the right role.', it: 'Dimensiona una richiesta e la passa al ruolo giusto.' },
  'platform': { en: 'Git flow, merge checks and release infrastructure.', it: 'Git flow, controlli di merge e infrastruttura di rilascio.' },
  'product-research': { en: 'Turns ideas into specs and tracked work.', it: 'Trasforma le idee in specifiche e lavoro tracciato.' },
  'qa': { en: 'Checks work independently before it ships.', it: 'Verifica il lavoro in modo indipendente prima del rilascio.' },
  'release': { en: 'Ships, promotes, backports and hotfixes.', it: 'Pubblica, promuove, fa backport e hotfix.' },
  'security': { en: 'A security sweep and sign-off before launch.', it: 'Un controllo di sicurezza con approvazione prima del lancio.' },
  'session': { en: 'How agents ask you for decisions and keep you posted.', it: 'Come gli agenti ti chiedono le decisioni e ti tengono aggiornato.' },
  'triage': { en: 'Sorts errors, dependency PRs, review comments and inboxes into verdicts or tickets.', it: 'Smista errori, PR di dipendenze, commenti di review e inbox in verdetti o ticket.' },
  'ui-design': { en: 'Designs and reviews interfaces and design systems.', it: 'Progetta e rivede interfacce e design system.' },
  'visual': { en: 'Colour, type and layout rules shared by everything that gets designed.', it: 'Regole di colore, tipografia e layout condivise da tutto ciò che si progetta.' },
}
export const pluginSummary = (lang: Lang, name: string, fallback: string) =>
  summaries[name]?.[lang] ?? fallback
