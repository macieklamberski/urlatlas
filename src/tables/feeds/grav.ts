import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// A site is self-hosted on any domain, so the table only builds its feeds. The site root has no
// path to suffix, so its feed is `/.rss`.
const feeds = feedRows([
  { key: 'page', main: '{scheme}://{host}{/base*}{/path*}.rss', format: 'rss' },
  { key: 'page', main: '{scheme}://{host}{/base*}/.rss', format: 'rss' },
  { key: 'page', main: '{scheme}://{host}{/base*}{/path*}.atom', format: 'atom' },
  { key: 'page', main: '{scheme}://{host}{/base*}/.atom', format: 'atom' },
])

export const grav = defineFeedUrls('grav', feeds)
