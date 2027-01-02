import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/strikingly.js'

// No page links the feed, and a site without a blog serves it with no items.
const feeds = feedRows([{ key: 'blog', main: '{scheme}://{host}/blog/feed.xml' }])

export const strikingly = defineFeedUrls('strikingly', feeds, { hosts, isQueryKept: false })
