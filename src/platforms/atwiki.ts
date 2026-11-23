import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { exact: ['w.atwiki.jp'] }

// The wiki also serves its rss10.xml at /rss, a spelling feeds are stored under but never built.
const feeds = feedRows([
  {
    key: 'updated-pages',
    main: 'https://w.atwiki.jp/{wiki}/rss10.xml',
    format: 'rdf',
    aliases: ['https://w.atwiki.jp/{wiki}/rss'],
  },
  { key: 'updated-pages', main: 'https://w.atwiki.jp/{wiki}/feed.atom', format: 'atom' },
  { key: 'new-pages', main: 'https://w.atwiki.jp/{wiki}/rss10_new.xml', format: 'rdf' },
])

const pages = pageRows([{ key: 'wiki', main: 'https://w.atwiki.jp/{wiki}/{*}' }])

export const atwiki = {
  hosts,
  feeds: defineFeedUrls('atwiki', feeds),
  pages: defineUrls(pages, { isFallThrough: true }),
} satisfies Platform
