import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { wordOrHyphenRegex } from '../utils/urls.js'

const hosts = { exact: ['crates.io', 'www.crates.io'] }

const feeds = feedRows([
  { key: 'releases', main: 'https://static.crates.io/rss/crates/{crate}.xml' },
  { key: 'new-crates', main: 'https://static.crates.io/rss/crates.xml' },
  { key: 'updates', main: 'https://static.crates.io/rss/updates.xml' },
])

// A crate name is letters, digits, underscores and hyphens.
const pages = pageRows([
  {
    key: 'crate',
    main: 'https://crates.io/crates/{crate}{/tail*}',
    checks: { crate: wordOrHyphenRegex },
  },
  { key: 'home', main: 'https://crates.io' },
])

export const cratesIoFeeds = defineFeedUrls('crates-io', feeds)

export const cratesIoPages = definePageUrls(pages)

export const cratesIo = definePlatform({
  hosts,
  feeds: cratesIoFeeds,
  pages: cratesIoPages,
})
