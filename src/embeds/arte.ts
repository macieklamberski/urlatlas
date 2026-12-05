import { isLocale } from 'trousse'
import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'

const checks = { language: isLocale }

// The share snippet frames `/embeds/{language}/{id}`, and the language picks the version the
// player shows. The program's page names the same program, and the retired guide route answers 301
// onto it. The retired players took the program's config URL on `api.arte.tv` in `json_url`, and
// that URL names the program under every config version. The route words answer 404 in capitals.
const embeds = pageRows([
  {
    key: 'program',
    main: 'https://www.arte.tv/embeds/{language}/{id}',
    aliases: [
      'https://www.arte.tv/{language}/videos/{id}/{slug}/',
      'https://www.arte.tv/{language}/videos/{id}/',
      'https://www.arte.tv/guide/{language}/{id}/{slug}',
      'https://api.arte.tv/api/player/{version}/config/{language}/{id}',
    ],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  checks,
  isQueryKept: false,
  lenient: { hostWww: true, trailingSlash: true },
}

export const arte = /* @__PURE__ */ defineTable(embeds, embedOptions)
