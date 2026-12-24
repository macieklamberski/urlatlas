import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/webnode.js'

// A site on its own domain is known only by its marker, so its feeds are built here but not
// claimed. The site-wide row comes first, as it also fits the section row.
const feeds = feedRows([
  { key: 'articles', main: '{scheme}://{host}/rss/all.xml' },
  { key: 'section', main: '{scheme}://{host}/rss/{section}.xml' },
])

export const webnode = defineFeedUrls('webnode', feeds, { hosts, lenient: { tenantWww: true } })
