import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'
import { hosts } from '../pages/discourse.js'

const feedChecks = { topicId: digitsRegex }

// The feeds of a forum from its root, which a platform subdomain serves from and an install on its
// own domain can put under a sub-path its markup names.
const feeds = feedRows([
  { key: 'topic', main: '{scheme}://{host}{/base*}/t/{slug}/{topicId}.rss' },
  { key: 'activity', main: '{scheme}://{host}{/base*}/u/{username}/activity.rss' },
  { key: 'category', main: '{scheme}://{host}{/base*}/c{/category*}.rss' },
  { key: 'tag', main: '{scheme}://{host}{/base*}/tag/{slug}/{id}.rss' },
  { key: 'tag', main: '{scheme}://{host}{/base*}/tag/{slug}.rss' },
  // Removal candidate: a feed of one setting the reader picks.
  { key: 'top', main: '{scheme}://{host}{/base*}/top.rss?period={period}' },
  { key: 'top', main: '{scheme}://{host}{/base*}/top.rss' },
  { key: 'latest', main: '{scheme}://{host}{/base*}/latest.rss' },
  { key: 'posts', main: '{scheme}://{host}{/base*}/posts.rss' },
])

export const discourse = defineFeedUrls('discourse', feeds, { hosts, checks: feedChecks })
