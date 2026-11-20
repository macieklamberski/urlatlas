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

const pages = [] as const

export const v2ex = {
  hosts,
  feeds: defineFeedUrls('v2ex', feeds),
  pages: defineUrls(pages),
} satisfies Platform
