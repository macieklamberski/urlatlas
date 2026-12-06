import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'
import { wordRegex } from '../utils/urls.js'

// A video hash is letters and digits, in the case it was issued in.
const checks = { id: wordRegex }

// The player answers the same shell for any hash, and the video API names the hash. The player
// path without its `/vt/frame` tail serves the same shell. The script facade `/embed/{id}` writes
// the player frame for the hash, and the video page names the same video. The route words are
// lowercase only: `/VIDEO/…` answers the site's own page.
const embeds = embedRows([
  {
    key: 'video',
    main: 'https://www.aparat.com/video/video/embed/videohash/{id}/vt/frame',
    aliases: [
      'https://www.aparat.com/video/video/embed/videohash/{id}',
      'https://www.aparat.com/embed/{id}',
    ],
    page: 'https://www.aparat.com/v/{id}',
  },
])

// An embed keeps no parameter its rows do not name.
const embedOptions = {
  checks,
  isQueryKept: false,
  lenient: { hostWww: true, trailingSlash: true },
}

export const aparat = /* @__PURE__ */ defineEmbedUrls(embeds, embedOptions)
