import { isLocaleOrRegion } from 'trousse'
import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'

// The interface language in front of the route, which a 301 lowercases.
const checks = { locale: isLocaleOrRegion }

// The player answers 404 for an unknown hash. Every locale in front of the route serves the same
// document in its own interface language, and a path with none answers 301 onto `/en/`. The
// older `/{locale}/document/embed/{hash}` names the same hash, which plays on the current route.
// The document's own page sits in a numeric id space no row joins to the hash.
const embeds = pageRows([
  {
    key: 'document',
    main: 'https://www.yumpu.com/{locale}/embed/view/{hash}',
    aliases: ['https://www.yumpu.com/{locale}/document/embed/{hash}'],
  },
  {
    key: 'document',
    main: 'https://www.yumpu.com/en/embed/view/{hash}',
    aliases: ['https://www.yumpu.com/embed/view/{hash}'],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  checks,
  isQueryKept: false,
  lenient: { hostWww: true, trailingSlash: true },
}

export const yumpu = /* @__PURE__ */ defineTable(embeds, embedOptions)
