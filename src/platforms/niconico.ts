import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { wordOrHyphenRegex } from '../utils/urls.js'

const hosts = { exact: ['ch.nicovideo.jp'] }

const feeds = feedRows([
  { key: 'videos', main: 'https://ch.nicovideo.jp/{channel}/video?rss=2.0' },
  { key: 'live', main: 'https://ch.nicovideo.jp/{channel}/live?rss=2.0' },
  { key: 'blog', main: 'https://ch.nicovideo.jp/{channel}/blomaga/nico/feed' },
])

// A channel name is letters, digits, underscores and hyphens.
const pages = pageRows([
  {
    key: 'live',
    main: 'https://ch.nicovideo.jp/{channel}/live{/tail*}',
    checks: { channel: wordOrHyphenRegex },
  },
  {
    key: 'blomaga',
    main: 'https://ch.nicovideo.jp/{channel}/blomaga{/tail*}',
    checks: { channel: wordOrHyphenRegex },
  },
  {
    key: 'channel',
    main: 'https://ch.nicovideo.jp/{channel}{/tail*}',
    checks: { channel: wordOrHyphenRegex },
  },
])

export const niconicoFeeds = defineFeedUrls('niconico', feeds)

export const niconicoPages = definePageUrls(pages)

export const niconico = definePlatform({
  hosts,
  feeds: niconicoFeeds,
  pages: niconicoPages,
})
