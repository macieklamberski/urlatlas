import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

const feeds = feedRows([{ key: 'podcast', main: '{scheme}://podster.fm/rss.xml?pid={podcastId}' }])

export const podster = defineFeedUrls('podster', feeds, { checks: { podcastId: digitsRegex } })
