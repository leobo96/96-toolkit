export type PluginSection = {
  startHere?: string
  guides: string[]
  concepts: string[]
  reference: string[]
  agents: string[]
}

export type Plugin = {
  name: string
  displayName: string
  description: string
  version: string
  ownerOnly: boolean
  ownerPieceCount: number
  skillCount: number
  kind: string
  plugin: string
  sections: PluginSection
  hooks: string[]
  oxCount: number
  note?: string
}

export type PluginByName = Record<string, Plugin>
