import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenant: ['castos.com'] }

// A feed id is letters and digits.
const feedIdRegex = /^[a-z0-9]+$/i

const checks = { feedId: feedIdRegex }

const feeds = feedRows([
  {
    key: 'podcast',
    main: 'https://feeds.castos.com/{feedId}',
    aliases: [
      // The show site redirects /feed to its feeds.castos.com URL.
      '{scheme}://{host}/feed',
    ],
  },
])

const pages = pageRows([{ key: 'show', main: '{scheme}://{slug}.{domain}{/tail*}' }])

export const castosFeeds = defineFeedUrls('castos', feeds, {
  hosts,
  checks,
  lenient: { trailingSlash: true },
})

export const castosPages = definePageUrls(pages, { hosts, checks })

export const castos = definePlatform({
  hosts,
  feeds: castosFeeds,
  pages: castosPages,
})
