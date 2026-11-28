import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { tenant: ['omeka.net'] }

const checks = { id: digitsRegex }

// A site on a custom domain is known only by its marker, so its feeds are built in resolve, under
// the install root the page gives, and claimed only on Omeka's own domain. A browse query other
// than the dropped parameters makes a feed the filtered items one. The short `/items` route and an
// item shown inside an exhibit serve the same feeds, so they are claimed under the same keys.
const feeds = feedRows([
  {
    key: 'items',
    main: '{scheme}://{host}{/base*}/items/browse?output=rss2',
    format: 'rss',
    aliases: [
      '{scheme}://{host}{/base*}/items?output=rss2',
      // A site whose homepage is the items browse serves the items feed at its root too.
      '{scheme}://{host}{/base*}/?output=rss2',
    ],
  },
  {
    key: 'items',
    main: '{scheme}://{host}{/base*}/items/browse?output=atom',
    format: 'atom',
    aliases: [
      '{scheme}://{host}{/base*}/items?output=atom',
      '{scheme}://{host}{/base*}/?output=atom',
    ],
  },
  // The browse serves the items feed page by page.
  {
    key: 'items',
    main: '{scheme}://{host}{/base*}/items/browse/{page}?output=rss2',
    format: 'rss',
  },
  {
    key: 'items',
    main: '{scheme}://{host}{/base*}/items/browse/{page}?output=atom',
    format: 'atom',
  },
  {
    key: 'filtered-items',
    main: '{scheme}://{host}{/base*}/items/browse/tag/{tag}?output=rss2',
    format: 'rss',
  },
  {
    key: 'filtered-items',
    main: '{scheme}://{host}{/base*}/items/browse/tag/{tag}?output=atom',
    format: 'atom',
  },
  {
    key: 'item',
    main: '{scheme}://{host}{/base*}/items/show/{id}?output=atom',
    format: 'atom',
    aliases: ['{scheme}://{host}{/base*}/exhibits/show/{exhibit}/item/{id}?output=atom'],
  },
])

const pages = pageRows([])

export const omeka = {
  hosts,
  feeds: defineFeedUrls('omeka', feeds, { hosts, checks }),
  pages: definePageUrls(pages, { hosts, checks }),
} satisfies Platform
