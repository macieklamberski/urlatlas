import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks } from '../pages/mybb.js'

// MyBB is self-hosted and known only by its page marker, so nothing in a feed URL names it and the
// table only builds, under the board URL the page names.
const feeds = feedRows([
  { key: 'forum', main: '{scheme}://{host}{/base*}/syndication.php?fid={forumId}', format: 'rss' },
  {
    key: 'forum',
    main: '{scheme}://{host}{/base*}/syndication.php?type=atom1.0&fid={forumId}',
    format: 'atom',
  },
  { key: 'threads', main: '{scheme}://{host}{/base*}/syndication.php', format: 'rss' },
  {
    key: 'threads',
    main: '{scheme}://{host}{/base*}/syndication.php?type=atom1.0',
    format: 'atom',
  },
])

export const mybb = defineFeedUrls('mybb', feeds, { checks })
