import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'

// The player answers 302 onto its trailing slash. The retired `/videoembed/{id}` and
// `/video/{source}/{id}/imdb/embed` answer 302 onto it, whatever the source word. The video's
// watch page, under a source word or none, names the same video.
const embeds = embedRows([
  {
    key: 'video',
    main: 'https://www.imdb.com/video/embed/{id}/',
    aliases: [
      'https://www.imdb.com/videoembed/{id}',
      'https://www.imdb.com/video/{source}/{id}/imdb/embed',
      'https://www.imdb.com/video/{source}/{id}/',
    ],
    page: 'https://www.imdb.com/video/{id}/',
  },
])

// An embed keeps no parameter its rows do not name.
const embedOptions = {
  isQueryKept: false,
  lenient: { hostWww: true, textCase: true, trailingSlash: true },
}

export const imdb = /* @__PURE__ */ defineEmbedUrls(embeds, embedOptions)
