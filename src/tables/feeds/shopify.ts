import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks, hosts } from '../pages/shopify.js'

// A store on its own domain is known only by its header, so its feeds are built here but not
// claimed. A collection and a collection narrowed to product tags are linked from pages `resolve`
// does not read, so the table only claims them.
const feeds = feedRows([
  { key: 'blog', main: '{scheme}://{host}/blogs/{handle}.atom' },
  { key: 'blog-tag', main: '{scheme}://{host}/blogs/{handle}/tagged/{tag}.atom' },
  { key: 'collection', main: '{scheme}://{host}/collections/{handle}.atom' },
  { key: 'collection-tag', main: '{scheme}://{host}/collections/{handle}/{tags}.atom' },
  // Below the feeds without a locale, so `/collections/collections/{tags}.atom` reads as a
  // collection named collections, not as the locale `collections`.
  { key: 'blog', main: '{scheme}://{host}/{locale}/blogs/{handle}.atom' },
  {
    key: 'blog-tag',
    main: '{scheme}://{host}/{locale}/blogs/{handle}/tagged/{tag}.atom',
  },
  { key: 'collection', main: '{scheme}://{host}/{locale}/collections/{handle}.atom' },
  {
    key: 'collection-tag',
    main: '{scheme}://{host}/{locale}/collections/{handle}/{tags}.atom',
  },
])

export const shopify = defineFeedUrls('shopify', feeds, { hosts, checks })
