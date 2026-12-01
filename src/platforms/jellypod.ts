import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenant: ['jellypod.com'] }

const feeds = feedRows([{ key: 'podcast', main: '{scheme}://{host}/rss' }])

const pages = pageRows([{ key: 'show', main: '{scheme}://{host}{/tail*}' }])

export const jellypodFeeds = defineFeedUrls('jellypod', feeds, {
  hosts,
  lenient: { trailingSlash: true },
})

export const jellypodPages = definePageUrls(pages, { hosts })

export const jellypod = definePlatform({
  hosts,
  feeds: jellypodFeeds,
  pages: jellypodPages,
})
