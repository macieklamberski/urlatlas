import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

// NetCrew CMS runs on each site's own domain and is known only by its page marker, so the table
// only builds. The list id names the format, `10` for RSS 1.0 and `20` for RSS 2.0, and an install
// serves one of the two, so both are spellings of one feed.
const feeds = feedRows([
  { key: 'updates', main: '{root}/rss/10/list1.xml', aliases: ['{root}/rss/20/list1.xml'] },
])

const pages = pageRows([])

export const netcrew = {
  feeds: defineFeedUrls('netcrew', feeds),
  pages: definePageUrls(pages),
} satisfies Platform
