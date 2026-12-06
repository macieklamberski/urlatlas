import { defineTable } from 'urlmason'
import { urlRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

const checks = { version: digitsRegex }

// The embed code frames a chart at one published version, and the bare chart path serves the
// latest. A chart ID is case-sensitive: `8SK4Y` answers 404 where `8sk4Y` plays. The loader script
// and the static PNG name the chart without a version. A path without its trailing slash answers
// 307 to the one with it. An unpublished chart's preview carries its token in the fragment.
const embeds = urlRows([
  {
    key: 'chart',
    main: 'https://datawrapper.dwcdn.net/{id}/',
    aliases: [
      'https://datawrapper.dwcdn.net/{id}/embed.js',
      'https://datawrapper.dwcdn.net/{id}/full.png',
    ],
  },
  {
    key: 'chart',
    main: 'https://datawrapper.dwcdn.net/{id}/{version}/',
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  checks,
  isQueryKept: false,
  lenient: { trailingSlash: true },
}

export const datawrapper = /* @__PURE__ */ defineTable(embeds, embedOptions)
