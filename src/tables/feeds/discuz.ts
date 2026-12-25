import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks } from '../pages/discuz.js'

// A board runs on its own domain and is known only by its marker, so its feeds are built here but
// not claimed. `discuz` serves Discuz! X, and `discuzLegacy` Discuz! 7 and older, whose board and
// site feeds come from `rss.php`.
const feeds = feedRows([
  { key: 'board', main: '{scheme}://{host}{/base*}/forum.php?mod=rss&fid={boardId}&auth=0' },
  { key: 'site', main: '{scheme}://{host}{/base*}/forum.php?mod=rss' },
  { key: 'blog', main: '{scheme}://{host}{/base*}/home.php?mod=rss&uid={userId}' },
])

const legacyFeeds = feedRows([
  { key: 'board', main: '{scheme}://{host}{/base*}/rss.php?fid={boardId}&auth=0' },
  { key: 'site', main: '{scheme}://{host}{/base*}/rss.php?auth=0' },
])

export const discuz = defineFeedUrls('discuz', feeds, { checks })

export const discuzLegacy = defineFeedUrls('discuz', legacyFeeds, { checks })
