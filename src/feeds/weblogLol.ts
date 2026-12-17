import { hosts } from '../pages/weblogLol.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

// An http feed redirects to the blog's https home page, not to the feed.
const feeds = feedRows([
  { key: 'posts', main: '{scheme}://{host}/rss.xml', format: 'rss' },
  { key: 'posts', main: '{scheme}://{host}/atom.xml', format: 'atom' },
  { key: 'posts', main: '{scheme}://{host}/feed.json', format: 'json' },
])

export const weblogLol = defineFeedUrls('weblog-lol', feeds, { hosts })
