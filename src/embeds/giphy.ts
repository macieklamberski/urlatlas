import { defineTable } from 'urlmason'
import { urlRows } from '../utils/rows.js'
import { alphanumericRegex } from '../utils/urls.js'

// A GIF ID holds letters and digits, which is where a page's title slug ends.
const checks = { id: alphanumericRegex }

// The embed route is the player, and the GIF's page refuses framing. The page, with or without its
// title slug, the Twitter card frame and the file on a media host name the same GIF. A file URL the
// API hands out puts a `v1.{cid}` segment before the ID. The player answers 308 from a trailing
// slash and 404 to its route word in capitals.
const embeds = urlRows([
  {
    key: 'gif',
    main: 'https://giphy.com/embed/{id}',
    aliases: [
      '{scheme}://giphy.com/embed/{id}',
      '{scheme}://giphy.com/embed/{id}/twitter/iframe',
      '{scheme}://giphy.com/gifs/{slug}-{id}',
      '{scheme}://giphy.com/gifs/{id}',
      '{scheme}://{media}.giphy.com/media/{id}/giphy.gif',
      '{scheme}://{media}.giphy.com/media/v1.{cid}/{id}/giphy.gif',
    ],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  checks,
  isQueryKept: false,
  lenient: { textCase: true, trailingSlash: true },
}

export const giphy = /* @__PURE__ */ defineTable(embeds, embedOptions)
