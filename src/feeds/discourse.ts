import { hosts } from '../pages/discourse.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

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

// The period of a top feed and the options of a topic list, which its feed reads too. A list
// comes as `tags[]=`. `solved` and `assigned` are of two plugins.
const queryParamsRegex =
  /^(?:period|page|per_page|before|bumped_before|topic_ids|category|order|ascending|min_posts|max_posts|status|filter|state|search|q|f|subset|group_name|tags|match_all_tags|no_subcategories|no_tags|exclude_tag|solved|assigned)(?:\[\])?$/

export const discourse = defineFeedUrls('discourse', feeds, {
  hosts,
  checks: feedChecks,
  queryParams: queryParamsRegex,
})
