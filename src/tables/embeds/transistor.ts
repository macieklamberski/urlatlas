import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'
import { dotlessRegex } from '../../utils/urls.js'

// The player host serves an episode's audio as `/e/{id}.mp3`, so an id holds no dot.
const checks = { id: dotlessRegex, slug: dotlessRegex }

// An episode plays at `/e/{id}`, and its share page is `/s/{id}`. Any other segment after an
// episode id is a display option, as `/dark`. A show plays its newest episode at
// `/e/{slug}/latest` and its whole list at `/e/{slug}/playlist`, under the embed slug, which is
// not the show's subdomain. The player seeks to the `#t=` in an episode's fragment, as `#t=20m55s`.
const embeds = embedRows([
  { key: 'latest', main: 'https://share.transistor.fm/e/{slug}/latest' },
  { key: 'playlist', main: 'https://share.transistor.fm/e/{slug}/playlist' },
  {
    key: 'episode',
    main: 'https://share.transistor.fm/e/{id}#t={t}',
    aliases: ['https://share.transistor.fm/e/{id}/{option}#t={t}'],
    page: { main: 'https://share.transistor.fm/s/{id}' },
  },
  {
    key: 'episode',
    main: 'https://share.transistor.fm/e/{id}',
    aliases: ['https://share.transistor.fm/e/{id}/{option}'],
    page: { main: 'https://share.transistor.fm/s/{id}' },
  },
])

// `/e/megamaker/Latest` answers 404, and the main URL writes the route word in lowercase, which
// plays.
const embedOptions = {
  checks,
  isQueryKept: false,
  lenient: { textCase: true, trailingSlash: true },
}

export const transistor = defineEmbedUrls(embeds, embedOptions)
