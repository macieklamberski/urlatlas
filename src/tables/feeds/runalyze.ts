import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

const feeds = feedRows([{ key: 'athlete', main: '{scheme}://runalyze.com/athlete/{user}/feed' }])

export const runalyze = defineFeedUrls('runalyze', feeds, {
  lenient: { trailingSlash: true, valueCase: ['user'] },
})
