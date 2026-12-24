import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks } from '../pages/writeas.js'

const feeds = feedRows([
  { key: 'tag', main: '{scheme}://write.as/{username}/tag:{tag}/feed/' },
  { key: 'blog', main: '{scheme}://write.as/{username}/feed/' },
  { key: 'reader', main: '{scheme}://read.write.as/feed/' },
])

export const writeas = defineFeedUrls('writeas', feeds, { checks })
