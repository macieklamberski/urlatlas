import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/radiotalk.js'

const feeds = feedRows([{ key: 'program', main: '{scheme}://radiotalk.jp/rss/{programHash}' }])

// The server reads a hash in any letter case.
export const radiotalk = defineFeedUrls('radiotalk', feeds, {
  hosts,
  lenient: { trailingSlash: true, valueCase: ['programHash'] },
})
