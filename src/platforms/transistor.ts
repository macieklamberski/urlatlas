import { defineTable } from 'urlmason'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { dotlessRegex } from '../utils/urls.js'

const hosts = { tenant: ['transistor.fm'] }

const feeds = feedRows([{ key: 'podcast', main: 'https://feeds.transistor.fm/{slug}' }])

const pages = pageRows([{ key: 'show', main: '{scheme}://{slug}.{domain}{/tail*}' }])

// The player host serves an episode's audio as `/e/{id}.mp3`, so an id holds no dot.
const embedChecks = { id: dotlessRegex, slug: dotlessRegex }

// An episode plays at `/e/{id}`, and its share page is `/s/{id}`. Any other segment after an
// episode id is a display option, as `/dark`. A show plays its newest episode at
// `/e/{slug}/latest` and its whole list at `/e/{slug}/playlist`, under the embed slug, which is
// not the show's subdomain. The player seeks to the `#t=` in its fragment.
const embeds = pageRows([
  { key: 'latest', main: 'https://share.transistor.fm/e/{slug}/latest' },
  { key: 'playlist', main: 'https://share.transistor.fm/e/{slug}/playlist' },
  {
    key: 'episode',
    main: 'https://share.transistor.fm/e/{id}',
    aliases: ['https://share.transistor.fm/e/{id}/{option}', 'https://share.transistor.fm/s/{id}'],
  },
])

// A player keeps no parameter. `/e/megamaker/Latest` answers 404, and the main URL writes the
// route word in lowercase, which plays.
const embedOptions = {
  checks: embedChecks,
  isQueryKept: false,
  lenient: { textCase: true, trailingSlash: true },
}

export const transistor = definePlatform({
  hosts,
  feeds: defineFeedUrls('transistor', feeds, { lenient: { trailingSlash: true } }),
  pages: definePageUrls(pages, { hosts }),
  embeds: /* @__PURE__ */ defineTable(embeds, embedOptions),
})
