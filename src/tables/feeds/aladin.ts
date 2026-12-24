import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks } from '../pages/aladin.js'

// Aladin answers a username in any case, as `/HBooks/rss` and `/hbooks/rss`, with the same entries.
const feeds = feedRows([
  {
    key: 'category',
    main: '{scheme}://blog.aladin.co.kr/{username}/category/{categoryId}/rss',
  },
  { key: 'posts', main: '{scheme}://blog.aladin.co.kr/{username}/rss' },
])

export const aladin = defineFeedUrls('aladin', feeds, {
  lenient: { hostWww: false, valueCase: ['username'] },
  checks,
})
