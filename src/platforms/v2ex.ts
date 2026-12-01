import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { exact: ['www.v2ex.com', 'v2ex.com'] }

const feeds = feedRows([
  { key: 'node', main: 'https://www.v2ex.com/feed/{node}.xml' },
  { key: 'member', main: 'https://www.v2ex.com/feed/member/{username}.xml' },
  { key: 'tab', main: 'https://www.v2ex.com/feed/tab/{tab}.xml' },
  { key: 'index', main: 'https://www.v2ex.com/index.xml' },
])

// The home page narrows to a tab by the `tab` query, on any path no row above reads.
const pages = pageRows([
  { key: 'node', main: 'https://www.v2ex.com/go/{node}{/tail*}' },
  { key: 'member', main: 'https://www.v2ex.com/member/{username}{/tail*}' },
  { key: 'tab', main: 'https://www.v2ex.com{/tail*}?tab={tab}' },
  { key: 'home', main: 'https://www.v2ex.com{/tail*}' },
])

export const v2exFeeds = defineFeedUrls('v2ex', feeds)

export const v2exPages = definePageUrls(pages)

export const v2ex = definePlatform({
  hosts,
  feeds: v2exFeeds,
  pages: v2exPages,
})
