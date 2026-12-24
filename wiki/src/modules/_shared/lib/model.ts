import { agentByName, concepts, data, pluginByName, skillByName } from '../data/data'
// @ts-ignore plain-JS module shared with the Node tests
import { buildDocsSidebar } from './sidebar.js'

// Plugins appear in the order of the purpose groups, as everywhere else.
const orderedPlugins = () => data.groups.flatMap((g: any) => g.plugins).map((n: string) => pluginByName[n])
/** The docs sidebar; `current` expands that plugin. */
export const docsSidebar = (current?: any) =>
  buildDocsSidebar({ plugins: orderedPlugins(), concepts, current, skillByName, agentByName })
export const installCommand = (plugin: string) => `claude plugin install ${plugin}@96-toolkit --scope user`
export const MARKETPLACE_COMMAND = 'claude plugin marketplace add leobo96/96-toolkit'
