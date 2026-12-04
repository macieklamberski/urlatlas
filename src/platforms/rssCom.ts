import { isLocale } from 'trousse'
import { defineTable } from 'urlmason'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { exact: ['rss.com', 'www.rss.com'] }

const feeds = feedRows([{ key: 'podcast', main: 'https://media.rss.com/{show}/feed.xml' }])

// A page also sits under a locale, as /es/podcasts/ and /it/podcasts/.
const pages = pageRows([
  { key: 'podcast', main: 'https://rss.com/podcasts/{show}{/tail*}' },
  {
    key: 'podcast',
    main: 'https://rss.com/{locale}/podcasts/{show}{/tail*}',
    checks: { locale: isLocale },
  },
])

// The player plays an episode by its numeric id under the show's slug, and the show with its
// episode list under the slug alone. `v=2` asks for the layout the embed dialog writes, and `time`
// is where playback starts.
const embeds = pageRows([
  {
    key: 'episode',
    main: 'https://player.rss.com/{show}/{episodeId}?v=2{&time}',
    aliases: ['https://player.rss.com/{show}/{episodeId}{?time}'],
  },
  {
    key: 'podcast',
    main: 'https://player.rss.com/{show}?v=2{&time}',
    aliases: ['https://player.rss.com/{show}{?time}'],
  },
])

const embedOptions = {
  checks: { episodeId: digitsRegex },
  isQueryKept: false,
  lenient: { trailingSlash: true },
}

export const rssCom = definePlatform({
  hosts,
  feeds: defineFeedUrls('rss-com', feeds),
  pages: definePageUrls(pages, { lenient: { textCase: true } }),
  embeds: /* @__PURE__ */ defineTable(embeds, embedOptions),
})
