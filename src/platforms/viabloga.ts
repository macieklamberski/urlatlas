import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { dotlessRegex } from '../utils/urls.js'

const hosts = { tenant: ['viabloga.com'] }

// A category name carries no dot: its page is `/{category}.shtml`.
const checks = { category: dotlessRegex }

const feeds = feedRows([
  { key: 'posts', main: '{scheme}://{host}/index.xml', format: 'rss' },
  {
    key: 'posts',
    main: '{scheme}://{host}/atom.xml',
    format: 'atom',
    aliases: ['{scheme}://{host}/atom'],
  },
  { key: 'posts', main: '{scheme}://{host}/index.rdf', format: 'rdf' },
  { key: 'comments', main: '{scheme}://{host}/comments.xml', format: 'rss' },
  { key: 'wiki', main: '{scheme}://{host}/wiki.rdf', format: 'rdf' },
  // A category serves the same items with full text at `{category}_full.xml`. These rows go
  // after the named files above.
  { key: 'category', main: '{scheme}://{host}/{category}.xml', format: 'rss' },
  { key: 'category', main: '{scheme}://{host}/{category}_full.xml', format: 'rss' },
])

const pages = pageRows([
  { key: 'category', main: '{scheme}://{host}/{category}.shtml' },
  { key: 'blog', main: '{scheme}://{host}{/tail*}' },
])

export const viablogaFeeds = defineFeedUrls('viabloga', feeds, { hosts, checks })

export const viablogaPages = definePageUrls(pages, { hosts, checks })

export const viabloga = definePlatform({
  hosts,
  feeds: viablogaFeeds,
  pages: viablogaPages,
})
