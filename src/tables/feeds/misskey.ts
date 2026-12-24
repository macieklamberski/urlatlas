import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// Misskey is self-hosted and known only by its page marker, so nothing in a feed URL names it and
// the table only builds.
const feeds = feedRows([
  { key: 'posts', main: '{scheme}://{host}/@{username}.atom', format: 'atom' },
  { key: 'posts', main: '{scheme}://{host}/@{username}.rss', format: 'rss' },
  { key: 'posts', main: '{scheme}://{host}/@{username}.json', format: 'json' },
])

export const misskey = defineFeedUrls('misskey', feeds)
