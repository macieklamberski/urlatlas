import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'

// An episode id is hyphen-joined runs of letters and digits, as `wyvke-1aefb6c-pb`, so the route
// words `audio` and `multi` under `/media/player/` name no episode.
const checks = { id: /^[\da-z]+(?:-[\da-z]+)+$/i }

// The legacy `/media/player/{id}` answers 301 to the v2 player of the same episode, and
// so does the id with a stray `&` in front of its query, as `/{id}&?from=site`.
const embeds = embedRows([
  {
    key: 'episode',
    main: 'https://www.podbean.com/player-v2/?i={id}',
    aliases: [
      'https://www.podbean.com/media/player/{id}',
      'https://www.podbean.com/media/player/{id}&',
    ],
  },
])

const embedOptions = {
  checks,
  isQueryKept: false,
  lenient: { hostWww: true, trailingSlash: true },
}

export const podbean = defineEmbedUrls(embeds, embedOptions)
