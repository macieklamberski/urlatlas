import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/hashnode.js'

const feeds = feedRows([{ key: 'blog', main: '{scheme}://{host}/rss.xml' }])

export const hashnode = defineFeedUrls('hashnode', feeds, { hosts })
