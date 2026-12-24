import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

const feeds = feedRows([
  { key: 'site', main: '{scheme}://learnku.com/feed' },
  { key: 'community', main: '{scheme}://learnku.com/{community}/feed' },
])

export const learnku = defineFeedUrls('learnku', feeds)
