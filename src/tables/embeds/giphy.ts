import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'
import { alphanumericRegex } from '../../utils/urls.js'

// A GIF ID holds letters and digits, which is where a page's title slug ends.
const checks = { id: alphanumericRegex }

// The embed route frames, and the GIF's page refuses framing. The page, with or without its
// title slug, the Twitter card frame and the file on a media host name the same GIF, and a file URL
// may put a `v1.{cid}` segment before the ID. The embed answers 308 from a trailing slash and 404
// to its route word in capitals.
const embeds = embedRows([
  {
    key: 'gif',
    main: 'https://giphy.com/embed/{id}',
    aliases: [
      '{scheme}://giphy.com/embed/{id}',
      '{scheme}://giphy.com/embed/{id}/twitter/iframe',
      '{scheme}://giphy.com/gifs/{slug}-{id}',
      '{scheme}://giphy.com/gifs/{id}',
      '{scheme}://{media}.giphy.com/media/{id}/giphy.gif',
      '{scheme}://{media}.giphy.com/media/{id}/giphy.webp',
      '{scheme}://{media}.giphy.com/media/v1.{cid}/{id}/giphy.gif',
      '{scheme}://{media}.giphy.com/media/v1.{cid}/{id}/giphy.webp',
      '{scheme}://{media}.giphy.com/{id}.gif',
      '{scheme}://{media}.giphy.com/{id}.webp',
    ],
    page: { main: 'https://giphy.com/gifs/{id}' },
  },
])

const embedOptions = {
  checks,
  isQueryKept: false,
  lenient: { textCase: true, trailingSlash: true },
}

export const giphy = defineEmbedUrls(embeds, embedOptions)
