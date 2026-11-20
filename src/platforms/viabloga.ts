import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { dotlessRegex } from '../utils/urls.js'

const hosts = { tenants: ['viabloga.com'] }

const feeds = defineFeedUrls(
  'viabloga',
  [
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
  ],
  {
    hosts: { tenants: hosts.tenants },
    // A category name carries no dot: its page is `/{category}.shtml`.
    checks: { category: dotlessRegex },
  },
)

export const viabloga = {
  hosts,
  feeds,
} satisfies Platform
