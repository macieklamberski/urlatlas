import * as faviconTables from './faviconTables.js'
import * as feedTables from './feedTables.js'
import * as pageTables from './pageTables.js'
import * as platforms from './platforms.js'
import type { AnyFaviconUrlTable, AnyFeedUrlTable, AnyUrlTable, Platform } from './types.js'

// Every platform urlatlas exports.
export const defaultPlatforms: Array<Platform> = /* @__PURE__ */ Object.values(platforms)

// Every platform's feed table.
export const defaultFeeds: Array<AnyFeedUrlTable> = /* @__PURE__ */ Object.values(feedTables)

// Every platform's page table.
export const defaultPages: Array<AnyUrlTable> = /* @__PURE__ */ Object.values(pageTables)

// Every platform's favicon table.
export const defaultFavicons: Array<AnyFaviconUrlTable> =
  /* @__PURE__ */ Object.values(faviconTables)
