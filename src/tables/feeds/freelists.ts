import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// The older addresses end in a slash, which the server reads as no list.
const feeds = feedRows([{ key: 'list', main: '{scheme}://www.freelists.org/feed/{list}' }])

export const freelists = defineFeedUrls('freelists', feeds, { lenient: { trailingSlash: true } })
