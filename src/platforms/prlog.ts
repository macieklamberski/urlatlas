import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { exact: ['pressroom.prlog.org'] }

// A pressroom answers its feed under its id in any case, as `/TradingGroup101/latest.xml` and
// `/tradinggroup101/latest.xml`, with the same body.
const feeds = feedRows([
  { key: 'press-releases', main: 'https://pressroom.prlog.org/{pressroomId}/latest.xml' },
])

const pages = pageRows([
  { key: 'pressroom', main: 'https://pressroom.prlog.org/{pressroomId}{/tail*}' },
])

export const prlogFeeds = defineFeedUrls('prlog', feeds, {
  lenient: { valueCase: ['pressroomId'] },
})

export const prlogPages = definePageUrls(pages)

export const prlog = definePlatform({
  hosts,
  feeds: prlogFeeds,
  pages: prlogPages,
})
