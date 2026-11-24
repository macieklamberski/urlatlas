import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { dotlessRegex } from '../utils/urls.js'

const hosts = { tenant: ['viabloga.com'] }

// A category name carries no dot: its page is `/{category}.shtml`.
const feedChecks = { category: dotlessRegex }
const pageChecks = feedChecks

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
  {
    key: 'category',
    main: '{scheme}://{host}/{category}.xml',
    format: 'rss',
    aliases: ['{scheme}://{host}/{category}_full.xml'],
  },
])

const pages = pageRows([
  { key: 'category', main: '{scheme}://{host}/{category}.shtml' },
  { key: 'blog', main: '{scheme}://{host}{/tail*}' },
])

export const viabloga = {
  hosts,
  feeds: defineFeedUrls('viabloga', feeds, { hosts, checks: feedChecks }),
  pages: definePageUrls(pages, { hosts, checks: pageChecks }),
} satisfies Platform
