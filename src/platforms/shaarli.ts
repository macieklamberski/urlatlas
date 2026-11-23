import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

// An instance of any domain is known only by its marker, so its feeds are built here but not
// claimed. Installs older than 0.12 answer 404 on `/feed/*` and serve `/?do=rss` instead, and
// later installs redirect `/?do=rss` to the same feed.
const feeds = feedRows([
  { key: 'posts', main: '{root}/feed/rss', format: 'rss', aliases: ['{root}/?do=rss'] },
  { key: 'posts', main: '{root}/feed/atom', format: 'atom' },
])

const pages = pageRows([])

export const shaarli = {
  feeds: defineFeedUrls('shaarli', feeds),
  pages: definePageUrls(pages),
} satisfies Platform
