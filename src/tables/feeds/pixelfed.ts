import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// An instance is known only by its markup, so its feeds are built on the page's origin and claimed
// on no host.
const feeds = feedRows([{ key: 'posts', main: '{scheme}://{host}/users/{username}.atom' }])

export const pixelfed = defineFeedUrls('pixelfed', feeds)
