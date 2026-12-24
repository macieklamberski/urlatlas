import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// A pod runs on its own domain and is known only by its marker, so its feed is built here but not
// claimed.
const feeds = feedRows([{ key: 'posts', main: '{scheme}://{host}/public/{username}.atom' }])

export const diaspora = defineFeedUrls('diaspora', feeds)
