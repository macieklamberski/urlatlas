import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

const feeds = feedRows([{ key: 'show', main: '{scheme}://feed.pod.space/{show}' }])

export const podSpace = defineFeedUrls('pod-space', feeds, { lenient: { trailingSlash: true } })
