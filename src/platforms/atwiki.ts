import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['w.atwiki.jp'] }

// The wiki also serves its rss10.xml at /rss, a spelling feeds are stored under but never built.
const feeds = defineFeedUrls('atwiki', [
  {
    key: 'updated-pages',
    main: 'https://w.atwiki.jp/{wiki}/rss10.xml',
    format: 'rdf',
    aliases: ['https://w.atwiki.jp/{wiki}/rss'],
  },
  { key: 'updated-pages', main: 'https://w.atwiki.jp/{wiki}/feed.atom', format: 'atom' },
  { key: 'new-pages', main: 'https://w.atwiki.jp/{wiki}/rss10_new.xml', format: 'rdf' },
])

export const atwiki = {
  hosts,
  feeds,
} satisfies Platform
