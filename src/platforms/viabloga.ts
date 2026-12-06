import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, urlRows } from '../utils/rows.js'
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
  // after the named files above. The full text file reads first, or `cinema_full` reads as a
  // category, and a build writes the plain file, from the build-only copy of its row on top.
  {
    key: 'category',
    main: '{scheme}://{host}/{category}.xml',
    format: 'rss',
    isBuildOnly: true,
  },
  { key: 'category', main: '{scheme}://{host}/{category}_full.xml', format: 'rss' },
  { key: 'category', main: '{scheme}://{host}/{category}.xml', format: 'rss' },
])

const pages = urlRows([
  { key: 'category', main: '{scheme}://{host}/{category}.shtml' },
  { key: 'blog', main: '{scheme}://{host}{/tail*}' },
])

export const viabloga = definePlatform({
  hosts,
  feeds: defineFeedUrls('viabloga', feeds, { hosts, checks }),
  pages: definePageUrls(pages, { hosts, checks, lenient: { textCase: true } }),
})
