import { defineTable } from 'urlmason'
import { urlRows } from '../utils/rows.js'

// PowerPress, Blubrry's WordPress plugin, frames an episode from the publisher's own site, in the
// site's folder, by its post id and feed slug. `powerpress_player` picks nothing: the frame plays
// the same file without it.
const embeds = urlRows([
  { key: 'episode', main: '{scheme}://{host}{/base*}/?powerpress_embed={episode}' },
])

// A site is read on any host. A player keeps no parameter its rows do not name.
const embedOptions = {
  isQueryKept: false,
  lenient: { trailingSlash: true },
}

export const powerpress = /* @__PURE__ */ defineTable(embeds, embedOptions)
