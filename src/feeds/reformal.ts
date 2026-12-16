import { hosts } from '../pages/reformal.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

// A project serves the same feed with an `ia` idea id in the query, which the table reads as an
// extra parameter.
const feeds = feedRows([{ key: 'feedback', main: '{scheme}://{host}/proj/rss' }])

export const reformal = defineFeedUrls('reformal', feeds, { hosts, lenient: { tenantWww: true } })
