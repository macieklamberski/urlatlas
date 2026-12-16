import { hosts } from '../pages/proboards.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

// A forum on its own domain is known only by its markers, so its feed is built but not claimed.
const feeds = feedRows([{ key: 'posts', main: '{scheme}://{host}/rss/public' }])

export const proboards = defineFeedUrls('proboards', feeds, { hosts })
