import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'

// PowerPress, Blubrry's WordPress plugin, frames an episode from the publisher's own site, in the
// site's folder, by its post id and feed slug. `powerpress_player` picks nothing: the frame plays
// the same file without it.
const embeds = embedRows([
  { key: 'episode', main: 'https://{host}{/base*}/?powerpress_embed={episode}' },
])

// A site is read on any host.
const embedOptions = {
  isQueryKept: false,
  lenient: { trailingSlash: true },
}

export const powerpress = defineEmbedUrls(embeds, embedOptions)
