import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/prestocast.js'

// The address `/{username}/person/feed` describes the podcaster and holds no episode.
const feeds = feedRows([{ key: 'podcast', main: '{scheme}://prestocast.com/{username}/feed' }])

export const prestocast = defineFeedUrls('prestocast', feeds, {
  hosts,
  lenient: { valueCase: ['username'], trailingSlash: true },
})
