import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenant: ['lepodcast.fr'] }

const feeds = feedRows([
  { key: 'podcast', main: '{scheme}://{host}/rss', aliases: ['{scheme}://{host}/feed'] },
])

const pages = pageRows([{ key: 'show', main: '{scheme}://{host}{/tail*}' }])

export const podcloudFeeds = defineFeedUrls('podcloud', feeds, {
  hosts,
  lenient: { trailingSlash: true },
})

export const podcloudPages = definePageUrls(pages, { hosts })

export const podcloud = definePlatform({
  hosts,
  feeds: podcloudFeeds,
  pages: podcloudPages,
})
