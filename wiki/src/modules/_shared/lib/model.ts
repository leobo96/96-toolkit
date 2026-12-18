import { agentByName, concepts, conceptBySlug, skillByName } from '../data/data'
// @ts-ignore plain-JS module shared with the Node tests
import { buildPluginSidebar, buildToolkitSidebar } from './sidebar.js'

export const pluginSidebar = (plugin: any) => buildPluginSidebar(plugin, skillByName, conceptBySlug, agentByName)
export const toolkitSidebar = () => buildToolkitSidebar(concepts)
export const installCommand = (plugin: string) => `claude plugin install ${plugin}@96-toolkit --scope user`
export const MARKETPLACE_COMMAND = 'claude plugin marketplace add leobo96/96-toolkit'
