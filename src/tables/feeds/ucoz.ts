import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks, hosts } from '../pages/ucoz.js'

const feeds = feedRows([
  { key: 'blog', main: '{scheme}://{host}/blog/rss' },
  { key: 'board', main: '{scheme}://{host}/board/rss' },
  { key: 'dir', main: '{scheme}://{host}/dir/rss' },
  { key: 'load', main: '{scheme}://{host}/load/rss' },
  { key: 'news', main: '{scheme}://{host}/news/rss' },
  { key: 'photo', main: '{scheme}://{host}/photo/rss' },
  { key: 'publ', main: '{scheme}://{host}/publ/rss' },
  { key: 'stuff', main: '{scheme}://{host}/stuff/rss' },
  {
    key: 'forum',
    main: '{scheme}://{host}/forum/rss',
    // uCoz serves the forum feed as section 0 too.
    aliases: ['{scheme}://{host}/forum/0-0-0-37'],
  },
  { key: 'forum-section', main: '{scheme}://{host}/forum/{sectionId}-0-0-37' },
])

// uCoz's own site serves no site feed, so the feed table reads a site's host alone.
export const ucoz = defineFeedUrls('ucoz', feeds, {
  hosts: { tenant: hosts.tenant },
  checks,
  lenient: { trailingSlash: true },
})
