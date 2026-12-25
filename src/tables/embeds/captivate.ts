import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'
import { uuidRegex } from '../../utils/urls.js'

const checks = { id: uuidRegex }

// The player lives on player.captivate.fm, which is no show, by a route word and a uuid. A trailing
// slash serves the same player. `t` is the start position, as the player's share dialog writes it. A bare
// uuid is an episode, and a show's `/latest` plays its newest episode alone.
const embeds = embedRows([
  {
    key: 'episode',
    main: 'https://player.captivate.fm/episode/{id}{?t}',
    aliases: ['https://player.captivate.fm/{id}{?t}'],
  },
  { key: 'show', main: 'https://player.captivate.fm/show/{id}{?t}' },
  { key: 'show', variant: 'latest', main: 'https://player.captivate.fm/show/{id}/latest{?t}' },
  { key: 'collection', main: 'https://player.captivate.fm/collection/{id}{?t}' },
])

export const captivate = defineEmbedUrls(embeds, {
  checks,
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { hostWww: true, trailingSlash: true },
})
