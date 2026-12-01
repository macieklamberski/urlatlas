import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { wordRegex } from '../utils/urls.js'

const hosts = { exact: ['theduckwebcomics.com', 'www.theduckwebcomics.com'] }

// A comic name is letters, digits and underscores, so favicon.ico is no comic.
const checks = { comic: wordRegex }

// The site answers a comic in any case, as `/Mangaijin/rss/` and `/mangaijin/rss/`, with the same
// entries.
const feeds = feedRows([{ key: 'comic', main: '{scheme}://{host}/{comic}/rss/' }])

const pages = pageRows([{ key: 'comic', main: '{scheme}://{host}/{comic}{/tail*}' }])

export const duckWebcomicsFeeds = defineFeedUrls('duck-webcomics', feeds, {
  hosts,
  lenient: { valueCase: ['comic'], trailingSlash: true },
  checks,
})

export const duckWebcomicsPages = definePageUrls(pages, { hosts, checks })

export const duckWebcomics = definePlatform({
  hosts,
  feeds: duckWebcomicsFeeds,
  pages: duckWebcomicsPages,
})
