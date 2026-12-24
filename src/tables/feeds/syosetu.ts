import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks } from '../pages/syosetu.js'

const feeds = feedRows([
  { key: 'author', main: '{scheme}://api.syosetu.com/writernovel/{writerId}.Atom' },
  { key: 'activity', main: '{scheme}://api.syosetu.com/writer/{writerId}.Atom' },
  { key: 'all-novels', main: '{scheme}://api.syosetu.com/allnovel.Atom' },
])

export const syosetu = defineFeedUrls('syosetu', feeds, { checks })
