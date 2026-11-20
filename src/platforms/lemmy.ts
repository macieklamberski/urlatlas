import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

// Lemmy is self-hosted, so nothing in a feed URL names it and the table only builds. A sort and a
// limit from the page carry into the feed, and the row with the most of them filled is built.
const feeds = defineFeedUrls('lemmy', [
  { key: 'community', main: '{root}/feeds/c/{community}.xml?sort={sort}&limit={limit}' },
  { key: 'community', main: '{root}/feeds/c/{community}.xml?sort={sort}' },
  { key: 'community', main: '{root}/feeds/c/{community}.xml?limit={limit}' },
  { key: 'community', main: '{root}/feeds/c/{community}.xml' },
  { key: 'user', main: '{root}/feeds/u/{username}.xml?sort={sort}&limit={limit}' },
  { key: 'user', main: '{root}/feeds/u/{username}.xml?sort={sort}' },
  { key: 'user', main: '{root}/feeds/u/{username}.xml?limit={limit}' },
  { key: 'user', main: '{root}/feeds/u/{username}.xml' },
  { key: 'all', main: '{root}/feeds/all.xml?sort={sort}&limit={limit}' },
  { key: 'all', main: '{root}/feeds/all.xml?sort={sort}' },
  { key: 'all', main: '{root}/feeds/all.xml?limit={limit}' },
  { key: 'all', main: '{root}/feeds/all.xml' },
  { key: 'local', main: '{root}/feeds/local.xml?sort={sort}&limit={limit}' },
  { key: 'local', main: '{root}/feeds/local.xml?sort={sort}' },
  { key: 'local', main: '{root}/feeds/local.xml?limit={limit}' },
  { key: 'local', main: '{root}/feeds/local.xml' },
])

export const lemmy = {
  feeds,
} satisfies Platform
