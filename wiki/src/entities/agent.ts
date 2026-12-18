export type AgentSoul = {
  name: string
  description: string
  source: string
}

export type AgentPreload = {
  name: string
  plugin?: string
}

export type Agent = {
  name: string
  description: string
  plugin: string
  reportsTo: string
  canSpawn: boolean
  pair?: string
  souls: AgentSoul[]
  preloaded: AgentPreload[]
  updated?: string | null
  edit?: string
}

export type AgentByName = Record<string, Agent>
