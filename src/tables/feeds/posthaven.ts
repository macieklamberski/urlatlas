import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/posthaven.js'

const feeds = feedRows([
  { key: 'posts', main: '{scheme}://{host}/posts.atom' },
  // Posthaven serves an undocumented per-tag Atom feed.
  { key: 'tag', main: '{scheme}://{host}/tag/{tag}.atom' },
])

export const posthaven = defineFeedUrls('posthaven', feeds, { hosts })
