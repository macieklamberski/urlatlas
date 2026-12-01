import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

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

const pages = pageRows([{ key: 'wiki', main: 'https://w.atwiki.jp/{wiki}{/tail*}' }])

export const atwikiFeeds = defineFeedUrls('atwiki', feeds)

export const atwikiPages = definePageUrls(pages)

export const atwiki = definePlatform({
  hosts,
  feeds: atwikiFeeds,
  pages: atwikiPages,
})
