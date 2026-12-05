import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'

// The player answers 302 onto its trailing slash. The retired `/videoembed/{id}` and
// `/video/{source}/{id}/imdb/embed` answer 302 onto it, whatever the source word.
const embeds = pageRows([
  {
    key: 'video',
    main: 'https://www.imdb.com/video/embed/{id}/',
    aliases: [
      'https://www.imdb.com/videoembed/{id}',
      'https://www.imdb.com/video/{source}/{id}/imdb/embed',
    ],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  isQueryKept: false,
  lenient: { hostWww: true, textCase: true, trailingSlash: true },
}

export const imdb = /* @__PURE__ */ defineTable(embeds, embedOptions)
