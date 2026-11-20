import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { getBrandDomainRegex } from '../utils/urls.js'

// Webnode's country domains, with `webnode.page` and `webnode.cat`.
const hosts = { tenants: [getBrandDomainRegex('webnode')] }

// A site on its own domain is known only by its marker, so its feeds are built here but not
// claimed. The site-wide row comes first, as it also fits the section row.
const feeds = defineFeedUrls(
  'webnode',
  [
    { key: 'articles', main: '{scheme}://{host}/rss/all.xml' },
    { key: 'section', main: '{scheme}://{host}/rss/{section}.xml' },
  ],
  {
    hosts,
  },
)

export const webnode = {
  hosts,
  feeds,
} satisfies Platform
