export { defaultFavicons } from './defaults.js'
export * from './faviconTables.js'
export type {
  AnyFaviconUrlTable as FaviconUrlTable,
  FaviconBuildOptions,
  FaviconEntry,
  FaviconKey,
  FaviconSpellings,
} from './types.js'
export { getMainFaviconUrlOfTables as getMainFaviconUrl } from './utils/favicons.js'
