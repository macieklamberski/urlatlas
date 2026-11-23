import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { exact: ['www.v2ex.com', 'v2ex.com'] }

const feeds = [
  { key: 'node', main: 'https://www.v2ex.com/feed/{node}.xml' },
  { key: 'member', main: 'https://www.v2ex.com/feed/member/{username}.xml' },
  { key: 'tab', main: 'https://www.v2ex.com/feed/tab/{tab}.xml' },
  { key: 'index', main: 'https://www.v2ex.com/index.xml' },
] as const

// The home page narrows to a tab by the `tab` query, on any path no row above reads.
const pages = [
  { key: 'node', main: 'https://www.v2ex.com/go/{node}/{*}' },
  { key: 'member', main: 'https://www.v2ex.com/member/{username}/{*}' },
  { key: 'tab', main: 'https://www.v2ex.com/{*}?tab={tab}' },
  { key: 'home', main: 'https://www.v2ex.com/{*}' },
] as const

export const v2ex = {
  hosts,
  feeds: defineFeedUrls('v2ex', feeds),
  pages: defineUrls(pages, { isFallThrough: true }),
} satisfies Platform
