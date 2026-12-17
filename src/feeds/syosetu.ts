import { checks } from '../pages/syosetu.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

const feeds = feedRows([
  { key: 'author', main: 'https://api.syosetu.com/writernovel/{writerId}.Atom' },
  { key: 'activity', main: 'https://api.syosetu.com/writer/{writerId}.Atom' },
  { key: 'all-novels', main: 'https://api.syosetu.com/allnovel.Atom' },
])

export const syosetu = defineFeedUrls('syosetu', feeds, { checks })
