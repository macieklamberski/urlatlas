import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'
import { wordOrHyphenRegex } from '../utils/urls.js'

const hosts = { exact: ['crates.io', 'www.crates.io'] }

const feeds = [
  { key: 'releases', main: 'https://static.crates.io/rss/crates/{crate}.xml' },
  { key: 'new-crates', main: 'https://static.crates.io/rss/crates.xml' },
  { key: 'updates', main: 'https://static.crates.io/rss/updates.xml' },
] as const

// A crate name is letters, digits, underscores and hyphens.
const pages = [
  {
    key: 'crate',
    main: 'https://crates.io/crates/{crate}/{*}',
    checks: { crate: wordOrHyphenRegex },
  },
  { key: 'home', main: 'https://crates.io' },
] as const

export const cratesIo = {
  hosts,
  feeds: defineFeedUrls('crates-io', feeds),
  pages: defineUrls(pages, { isFallThrough: true }),
} satisfies Platform
