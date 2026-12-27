import { data, pluginByName } from '../data/data'
// @ts-ignore plain-JS module shared with the Node tests
import { buildDocsSidebar } from './sidebar.js'

// Plugins appear in the order of the purpose groups, as everywhere else.
export const orderedPlugins = (): any[] => data.groups.flatMap((g: any) => g.plugins).map((n: string) => pluginByName[n])
/** The docs sidebar; `menu` is the phone menu, which lists only the index rows. */
export const docsSidebar = (menu = false) => buildDocsSidebar(menu ? [] : orderedPlugins())
export const installCommand = (plugin: string) => `claude plugin install ${plugin}@96-toolkit --scope user`
export const MARKETPLACE_COMMAND = 'claude plugin marketplace add leobo96/96-toolkit'
/** A plugin's name without the toolkit brand, for breadcrumbs. */
export const shortName = (plugin: any): string => plugin.displayName.replace(/^96 /, '')
