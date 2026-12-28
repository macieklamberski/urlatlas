import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks, hosts } from '../pages/shopify.js'

// A store on its own domain is known only by its header, so its feeds are built here but not
// claimed. A collection and a collection narrowed to product tags are linked from pages `resolve`
// does not read, so the table only claims them.
const feeds = feedRows([
  // A translated store changes the titles and links of a feed under its locale. A row with a locale
  // sits above its bare twin, since a build takes the first row its values fill.
  {
    key: 'blog-tag',
    main: '{scheme}://{host}/{locale}/blogs/{handle}/tagged/{tag}.atom',
  },
  // Above the row below, which takes `/blogs/collections/tagged/{tag}.atom` for the locale `blogs`
  // and refuses it.
  { key: 'blog-tag', main: '{scheme}://{host}/blogs/{handle}/tagged/{tag}.atom' },
  {
    key: 'collection-tag',
    main: '{scheme}://{host}/{locale}/collections/{handle}/{tags}.atom',
  },
  // Above the collection under a locale, so `/collections/collections/{tags}.atom` reads as a
  // collection named collections, not as the locale `collections`.
  { key: 'collection-tag', main: '{scheme}://{host}/collections/{handle}/{tags}.atom' },
  { key: 'blog', main: '{scheme}://{host}/{locale}/blogs/{handle}.atom' },
  { key: 'blog', main: '{scheme}://{host}/blogs/{handle}.atom' },
  { key: 'collection', main: '{scheme}://{host}/{locale}/collections/{handle}.atom' },
  { key: 'collection', main: '{scheme}://{host}/collections/{handle}.atom' },
])

export const shopify = defineFeedUrls('shopify', feeds, { hosts, checks })
