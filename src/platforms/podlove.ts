import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

// Podlove Podcast Publisher is a WordPress plugin, so a podcast sits on any domain and in any
// folder, and nothing in its URL names the plugin. Each feed takes the slug its owner sets, and the
// `?feed=` query serves it too.
const feeds = feedRows([
  {
    key: 'podcast',
    main: '{scheme}://{host}{/base*}/feed/{slug}/',
    aliases: ['{scheme}://{host}{/base*}/?feed={slug}'],
  },
])

const pages = pageRows([])

export const podloveFeeds = defineFeedUrls('podlove', feeds, { lenient: { trailingSlash: true } })

export const podlovePages = definePageUrls(pages)

export const podlove = definePlatform({
  feeds: podloveFeeds,
  pages: podlovePages,
})
