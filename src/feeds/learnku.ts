import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

const feeds = feedRows([
  { key: 'site', main: 'https://learnku.com/feed' },
  { key: 'community', main: 'https://learnku.com/{community}/feed' },
])

export const learnku = defineFeedUrls('learnku', feeds)
