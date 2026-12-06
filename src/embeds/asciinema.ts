import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'
import { alphanumericRegex } from '../utils/urls.js'

// A recording ID holds letters and digits, so a file of the recording, as `14.json`, is no ID.
const checks = { id: alphanumericRegex }

// The iframe route is the player, and the recording's page refuses framing. The page, the script
// loader the embed dialog writes and the SVG and PNG renders name the same recording. The player
// answers 308 from http, the same page from a trailing slash and 404 to its route words in
// capitals.
const embeds = embedRows([
  {
    key: 'recording',
    main: 'https://asciinema.org/a/{id}/iframe',
    aliases: [
      '{scheme}://asciinema.org/a/{id}/iframe',
      '{scheme}://asciinema.org/a/{id}.js',
      '{scheme}://asciinema.org/a/{id}.svg',
      '{scheme}://asciinema.org/a/{id}.png',
    ],
    page: 'https://asciinema.org/a/{id}',
  },
])

// An embed keeps no parameter its rows do not name.
const embedOptions = {
  checks,
  isQueryKept: false,
  lenient: { textCase: true, trailingSlash: true },
}

export const asciinema = /* @__PURE__ */ defineEmbedUrls(embeds, embedOptions)
