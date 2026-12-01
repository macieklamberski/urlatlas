import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { hexOrHyphenRegex } from '../utils/urls.js'

const hosts = { exact: ['player.soundon.fm'] }

const feeds = feedRows([
  { key: 'podcast', main: 'https://feeds.soundon.fm/podcasts/{podcastId}.xml' },
])

// The embed player names the podcast in its query. A podcast id is hex digits and hyphens.
const pages = pageRows([
  {
    key: 'podcast',
    main: 'https://player.soundon.fm/p/{podcastId}{/tail*}',
    aliases: ['https://player.soundon.fm/embed?podcast={podcastId}'],
    checks: { podcastId: hexOrHyphenRegex },
  },
])

export const soundonFeeds = defineFeedUrls('soundon', feeds)

export const soundonPages = definePageUrls(pages, { lenient: { trailingSlash: true } })

export const soundon = definePlatform({
  hosts,
  feeds: soundonFeeds,
  pages: soundonPages,
})
