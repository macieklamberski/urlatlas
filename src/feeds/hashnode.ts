import { hosts } from '../pages/hashnode.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

const feeds = feedRows([{ key: 'blog', main: '{scheme}://{host}/rss.xml' }])

export const hashnode = defineFeedUrls('hashnode', feeds, { hosts })
