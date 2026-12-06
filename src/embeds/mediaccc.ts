import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'

// `app.media.ccc.de` serves the same player on the same paths.
const embedHosts = { exact: ['media.ccc.de', 'app.media.ccc.de'] }

// The oEmbed answer writes the player `/v/{slug}/oembed`, and the talk page names the same talk.
// The player reads its deep link, as `#t=` where it starts, from the fragment, which passes
// through. The server answers 404 to the route words and the slug in another case.
const embeds = embedRows([
  {
    key: 'talk',
    main: 'https://media.ccc.de/v/{slug}/oembed',
    aliases: ['{scheme}://{host}/v/{slug}/oembed', '{scheme}://{host}/v/{slug}'],
    page: 'https://media.ccc.de/v/{slug}',
  },
])

// An embed keeps no parameter its rows do not name.
const embedOptions = {
  hosts: embedHosts,
  isQueryKept: false,
  lenient: { trailingSlash: true },
}

export const mediaccc = /* @__PURE__ */ defineEmbedUrls(embeds, embedOptions)
