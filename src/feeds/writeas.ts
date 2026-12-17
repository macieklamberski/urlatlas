import { checks } from '../pages/writeas.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

const feeds = feedRows([
  { key: 'tag', main: 'https://write.as/{username}/tag:{tag}/feed/' },
  { key: 'blog', main: 'https://write.as/{username}/feed/' },
])

export const writeas = defineFeedUrls('writeas', feeds, { checks })
