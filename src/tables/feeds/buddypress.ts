import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// A community runs on its own domain, so its feeds are built here but not claimed. The friends and
// member groups feeds hold what the friends and the groups of a member post.
const feeds = feedRows([
  { key: 'friends', main: '{scheme}://{host}{/base*}/members/{member}/activity/friends/feed/' },
  {
    key: 'member-groups',
    main: '{scheme}://{host}{/base*}/members/{member}/activity/groups/feed/',
  },
  { key: 'member', main: '{scheme}://{host}{/base*}/members/{member}/activity/feed/' },
  { key: 'group', main: '{scheme}://{host}{/base*}/groups/{group}/feed/' },
  { key: 'site', main: '{scheme}://{host}{/base*}/activity/feed/' },
])

export const buddypress = defineFeedUrls('buddypress', feeds, { lenient: { trailingSlash: true } })
