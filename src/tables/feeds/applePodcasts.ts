import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// A directory: each podcast's feed is hosted elsewhere, and only its page names it.
const feeds = feedRows([])

export const applePodcasts = defineFeedUrls('apple-podcasts', feeds)
