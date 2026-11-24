import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

// A wiki runs on its own domain, under its script path, and is known only by its marker, so its
// feeds are built here but not claimed. Its pages link a title encoded as a form, as
// `title=Talk%3AMain+Page`.
const feeds = feedRows([
  {
    key: 'history',
    main: '{root}/index.php?title={title}&action=history&feed=atom',
    format: 'atom',
    queryEncoding: 'form',
  },
  {
    key: 'recent-changes',
    main: '{root}/index.php?title=Special:RecentChanges&feed=atom',
    format: 'atom',
    queryEncoding: 'form',
  },
])

const pages = pageRows([])

export const mediawiki = {
  feeds: defineFeedUrls('mediawiki', feeds),
  pages: definePageUrls(pages),
} satisfies Platform
