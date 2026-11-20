import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { tenants: ['omeka.net'] }

// A site on a custom domain is known only by its marker, so its feeds are built in resolve, under
// the install root the page gives, and claimed only on Omeka's own domain. A browse query other
// than the dropped parameters makes a feed the filtered items one. The short `/items` route and an
// item shown inside an exhibit serve the same feeds, so they are claimed under the same keys.
const feeds = defineFeedUrls(
  'omeka',
  [
    {
      key: 'items',
      main: '{root}/items/browse?output=rss2',
      format: 'rss',
      aliases: [
        '{root}/items?output=rss2',
        // A site whose homepage is the items browse serves the items feed at its root too.
        '{root}/?output=rss2',
      ],
    },
    {
      key: 'items',
      main: '{root}/items/browse?output=atom',
      format: 'atom',
      aliases: ['{root}/items?output=atom', '{root}/?output=atom'],
    },
    // The browse serves the items feed page by page.
    { key: 'items', main: '{root}/items/browse/{page}?output=rss2', format: 'rss' },
    { key: 'items', main: '{root}/items/browse/{page}?output=atom', format: 'atom' },
    {
      key: 'filtered-items',
      main: '{root}/items/browse/tag/{tag}?output=rss2',
      format: 'rss',
    },
    {
      key: 'filtered-items',
      main: '{root}/items/browse/tag/{tag}?output=atom',
      format: 'atom',
    },
    {
      key: 'item',
      main: '{root}/items/show/{id}?output=atom',
      format: 'atom',
      aliases: ['{root}/exhibits/show/{exhibit}/item/{id}?output=atom'],
    },
  ],
  // An item id is digits.
  {
    hosts: { tenants: hosts.tenants },
    checks: { id: digitsRegex },
  },
)

export const omeka = {
  hosts,
  feeds,
} satisfies Platform
