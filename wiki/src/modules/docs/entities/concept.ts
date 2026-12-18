export type Concept = {
  slug: string
  title: string
  lede: string
  html: string
  plugin?: string
  updated?: string | null
  edit?: string
}

export type ConceptBySlug = Record<string, Concept>
