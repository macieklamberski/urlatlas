import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { exact: ['w.atwiki.jp'] }

// The wiki also serves its rss10.xml at /rss, a spelling feeds are stored under but never built.
const feeds = [
  {
    key: 'updated-pages',
    main: 'https://w.atwiki.jp/{wiki}/rss10.xml',
    format: 'rdf',
    aliases: ['https://w.atwiki.jp/{wiki}/rss'],
  },
  { key: 'updated-pages', main: 'https://w.atwiki.jp/{wiki}/feed.atom', format: 'atom' },
  { key: 'new-pages', main: 'https://w.atwiki.jp/{wiki}/rss10_new.xml', format: 'rdf' },
] as const

const pages = [{ key: 'wiki', main: 'https://w.atwiki.jp/{wiki}/{*}' }] as const

export const atwiki = {
  hosts,
  feeds: defineFeedUrls('atwiki', feeds),
  pages: defineUrls(pages, { isFallThrough: true }),
} satisfies Platform
