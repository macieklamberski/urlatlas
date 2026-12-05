import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, urlRows } from '../utils/rows.js'

const hosts = { tenant: ['transistor.fm'] }

const feeds = feedRows([{ key: 'podcast', main: 'https://feeds.transistor.fm/{slug}' }])

const pages = urlRows([{ key: 'show', main: '{scheme}://{slug}.{domain}{/tail*}' }])

export const transistor = definePlatform({
  hosts,
  feeds: defineFeedUrls('transistor', feeds, { lenient: { trailingSlash: true } }),
  pages: definePageUrls(pages, { hosts }),
})
