import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenant: ['transistor.fm'] }

const feeds = feedRows([{ key: 'podcast', main: 'https://feeds.transistor.fm/{slug}' }])

const pages = pageRows([{ key: 'show', main: '{scheme}://{slug}.{domain}{/tail*}' }])

export const transistorFeeds = defineFeedUrls('transistor', feeds, {
  lenient: { trailingSlash: true },
})

export const transistorPages = definePageUrls(pages, { hosts })

export const transistor = definePlatform({
  hosts,
  feeds: transistorFeeds,
  pages: transistorPages,
})
