import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, urlRows } from '../utils/rows.js'

const hosts = { tenant: ['lepodcast.fr'] }

const feeds = feedRows([
  { key: 'podcast', main: '{scheme}://{host}/rss', aliases: ['{scheme}://{host}/feed'] },
])

const pages = urlRows([{ key: 'show', main: '{scheme}://{host}{/tail*}' }])

export const podcloud = definePlatform({
  hosts,
  feeds: defineFeedUrls('podcloud', feeds, { hosts, lenient: { trailingSlash: true } }),
  pages: definePageUrls(pages, { hosts }),
})
