export type Skill = {
  name: string
  plugin: string
  description: string
  intents: string[]
  type: string
  section: 'guides' | 'reference'
  inputs: Array<{ name: string; description?: string; type?: string }>
  outputs: Array<{ name: string; description?: string; type?: string }>
  argumentHint?: string
  invocable?: 'user' | 'agent'
  updated?: string | null
  edit?: string
}

export type SkillByName = Record<string, Skill>
