import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { exact: ['crates.io', 'www.crates.io'] }

const feeds = [
  { key: 'releases', main: 'https://static.crates.io/rss/crates/{crate}.xml' },
  { key: 'new-crates', main: 'https://static.crates.io/rss/crates.xml' },
  { key: 'updates', main: 'https://static.crates.io/rss/updates.xml' },
] as const

const pages = [] as const

export const cratesIo = {
  hosts,
  feeds: defineFeedUrls('crates-io', feeds),
  pages: defineUrls(pages),
} satisfies Platform
