import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// A pressroom answers its feed under its id in any case, as `/TradingGroup101/latest.xml` and
// `/tradinggroup101/latest.xml`, with the same body.
const feeds = feedRows([
  { key: 'press-releases', main: '{scheme}://pressroom.prlog.org/{pressroomId}/latest.xml' },
])

export const prlog = defineFeedUrls('prlog', feeds, { lenient: { valueCase: ['pressroomId'] } })
