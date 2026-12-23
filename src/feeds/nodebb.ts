import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

// NodeBB is self-hosted and known only by its headers, so nothing in a feed URL names it and the
// table only builds, under the install root the page config names.
const feeds = feedRows([
  // A member's link adds the `uid` and `token` that open the private categories. A main URL drops
  // both and keeps the `cid` and `tag` that narrow the recent and popular feeds.
  {
    key: 'topic',
    main: '{scheme}://{host}{/base*}/topic/{topicId}.rss',
    aliases: ['{scheme}://{host}{/base*}/topic/{topicId}.rss?uid={uid}&token={token}'],
  },
  {
    key: 'category',
    main: '{scheme}://{host}{/base*}/category/{categoryId}.rss',
    aliases: ['{scheme}://{host}{/base*}/category/{categoryId}.rss?uid={uid}&token={token}'],
  },
  {
    key: 'recent',
    main: '{scheme}://{host}{/base*}/recent.rss',
    aliases: ['{scheme}://{host}{/base*}/recent.rss?uid={uid}&token={token}'],
  },
  {
    key: 'popular',
    main: '{scheme}://{host}{/base*}/popular.rss',
    aliases: ['{scheme}://{host}{/base*}/popular.rss?uid={uid}&token={token}'],
  },
])

export const nodebb = defineFeedUrls('nodebb', feeds)
