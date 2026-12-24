import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks, hosts } from '../pages/noticeable.js'

// A newspage serves its feeds on its own host, custom domains too. The `feed.*` rows read before
// the label rows, so a label named feed reads as the newspage feed.
const feeds = feedRows([
  { key: 'posts', main: '{scheme}://{host}/feed.rss', format: 'rss' },
  { key: 'posts', main: '{scheme}://{host}/feed.atom', format: 'atom' },
  { key: 'posts', main: '{scheme}://{host}/feed.json', format: 'json' },
  { key: 'label', main: '{scheme}://{host}/{label}.rss', format: 'rss' },
  { key: 'label', main: '{scheme}://{host}/{label}.atom', format: 'atom' },
  { key: 'label', main: '{scheme}://{host}/{label}.json', format: 'json' },
])

export const noticeable = defineFeedUrls('noticeable', feeds, { hosts, checks })
