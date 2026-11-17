import type { Platform } from '../types.js'
import { definePlatformFeeds } from '../utils/feeds.js'

const hosts = ['crates.io', 'www.crates.io']

const feeds = definePlatformFeeds([
  { key: 'crates-io:releases', template: 'https://static.crates.io/rss/crates/{crate}.xml' },
  { key: 'crates-io:new-crates', template: 'https://static.crates.io/rss/crates.xml' },
  { key: 'crates-io:updates', template: 'https://static.crates.io/rss/updates.xml' },
])

export const cratesIo = {
  hosts,
  feeds,
  getFeedHint: feeds.getFeedHint,
} satisfies Platform
