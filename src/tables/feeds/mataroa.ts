import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/mataroa.js'

const feeds = feedRows([{ key: 'blog', main: '{scheme}://{host}/rss/' }])

export const mataroa = defineFeedUrls('mataroa', feeds, { hosts, lenient: { trailingSlash: true } })
