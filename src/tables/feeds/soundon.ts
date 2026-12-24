import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

const feeds = feedRows([
  { key: 'podcast', main: '{scheme}://feeds.soundon.fm/podcasts/{podcastId}.xml' },
])

export const soundon = defineFeedUrls('soundon', feeds)
