import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// A hub is self-hosted on any domain, so the table only builds its feed.
const feeds = feedRows([{ key: 'channel', main: '{scheme}://{host}{/base*}/feed/{channel}' }])

export const hubzilla = defineFeedUrls('hubzilla', feeds, { lenient: { trailingSlash: true } })
