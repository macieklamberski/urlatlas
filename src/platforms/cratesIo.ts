import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['crates.io', 'www.crates.io'] }

const feeds = defineFeedUrls('crates-io', [
  { key: 'releases', main: 'https://static.crates.io/rss/crates/{crate}.xml' },
  { key: 'new-crates', main: 'https://static.crates.io/rss/crates.xml' },
  { key: 'updates', main: 'https://static.crates.io/rss/updates.xml' },
])

export const cratesIo = {
  hosts,
  feeds,
  getFeedHint: feeds.getFeedHint,
} satisfies Platform
