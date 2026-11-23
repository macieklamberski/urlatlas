import { isLocale } from 'trousse'
import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { exact: ['rss.com', 'www.rss.com'] }

const feeds = feedRows([{ key: 'podcast', main: 'https://media.rss.com/{show}/feed.xml' }])

// A page also sits under a locale, as /es/podcasts/ and /it/podcasts/.
const pages = pageRows([
  { key: 'podcast', main: 'https://rss.com/podcasts/{show}/{*}' },
  {
    key: 'podcast',
    main: 'https://rss.com/{locale}/podcasts/{show}/{*}',
    checks: { locale: isLocale },
  },
])

export const rssCom = {
  hosts,
  feeds: defineFeedUrls('rss-com', feeds),
  pages: defineUrls(pages, { isFallThrough: true }),
} satisfies Platform
