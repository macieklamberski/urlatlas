import { defineTable } from 'urlmason'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { exact: ['open.firstory.me', 'open.firstory.fm'], tenant: ['firstory.cc'] }

const feeds = feedRows([
  {
    key: 'podcast',
    main: 'https://feed.firstory.me/rss/user/{cuid}',
    aliases: [
      // Served spellings, which redirect to the one above. Claimed, never built.
      'https://open.firstory.me/rss/user/{cuid}',
      'https://open.firstory.fm/rss/user/{cuid}',
    ],
  },
])

const pages = pageRows([{ key: 'show', main: '{scheme}://{host}{/tail*}' }])

// The player moved from open.firstory.me, which answers 301 for every path onto open.firstory.fm.
// It matches the route words in lowercase only, and the story id in any case. A carrier spells the
// route words in capitals, so the main URL writes them in lowercase. The story page names the
// same episode.
const embeds = pageRows([
  {
    key: 'story',
    main: 'https://open.firstory.fm/embed/story/{storyId}',
    aliases: [
      'https://open.firstory.me/embed/story/{storyId}',
      'https://open.firstory.fm/story/{storyId}',
      'https://open.firstory.me/story/{storyId}',
    ],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  isQueryKept: false,
  lenient: { textCase: true, trailingSlash: true },
}

export const firstory = definePlatform({
  hosts,
  feeds: defineFeedUrls('firstory', feeds, { lenient: { hostWww: false } }),
  pages: definePageUrls(pages, { hosts, lenient: { hostWww: false, tenantWww: true } }),
  embeds: /* @__PURE__ */ defineTable(embeds, embedOptions),
})
