import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'
import { uuidRegex } from '../../utils/urls.js'

const checks = { id: uuidRegex }

// The player lives on player.captivate.fm, which is no show, by a route word and a uuid. A trailing
// slash serves the same player. `t` is the start position, as the player's share dialog writes it.
const embeds = embedRows([
  { key: 'episode', main: 'https://player.captivate.fm/episode/{id}{?t}' },
  { key: 'show', main: 'https://player.captivate.fm/show/{id}{?t}' },
])

export const captivate = defineEmbedUrls(embeds, {
  checks,
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { hostWww: true, trailingSlash: true },
})
