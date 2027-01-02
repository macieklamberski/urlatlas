import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/maily.js'

const feeds = feedRows([{ key: 'posts', main: '{scheme}://maily.so/{newsletter}/feed' }])

export const maily = defineFeedUrls('maily', feeds, {
  hosts,
  lenient: { valueCase: ['newsletter'], trailingSlash: true },
})
