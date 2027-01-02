import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// The feed a member's page links holds up to 50 posts in no order, and `/posts.rss` the newest 12.
const feeds = feedRows([
  { key: 'member', main: '{scheme}://www.growstuff.org/members/{member}.rss' },
  { key: 'member-posts', main: '{scheme}://www.growstuff.org/members/{member}/posts.rss' },
  { key: 'member-plantings', main: '{scheme}://www.growstuff.org/members/{member}/plantings.rss' },
  { key: 'member-harvests', main: '{scheme}://www.growstuff.org/members/{member}/harvests.rss' },
  { key: 'member-seeds', main: '{scheme}://www.growstuff.org/members/{member}/seeds.rss' },
  { key: 'posts', main: '{scheme}://www.growstuff.org/posts.rss' },
  { key: 'comments', main: '{scheme}://www.growstuff.org/comments.rss' },
  { key: 'crops', main: '{scheme}://www.growstuff.org/crops.rss' },
  { key: 'plantings', main: '{scheme}://www.growstuff.org/plantings.rss' },
  { key: 'harvests', main: '{scheme}://www.growstuff.org/harvests.rss' },
  { key: 'seeds', main: '{scheme}://www.growstuff.org/seeds.rss' },
])

export const growstuff = defineFeedUrls('growstuff', feeds, { isQueryKept: false })
