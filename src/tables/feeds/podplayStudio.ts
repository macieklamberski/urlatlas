import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

const checks = { podcastId: digitsRegex }

const feeds = feedRows([
  { key: 'podcast', main: '{scheme}://rss.podplaystudio.com/{podcastId}.xml' },
])

export const podplayStudio = defineFeedUrls('podplay-studio', feeds, { checks, isQueryKept: false })
