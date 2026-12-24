import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// A board is self-hosted on any domain, so the table only builds its feed.
const feeds = feedRows([
  { key: 'board', main: '{scheme}://{host}{/base*}/bbs/rss.php?bo_table={board}' },
])

export const gnuboard = defineFeedUrls('gnuboard', feeds)
