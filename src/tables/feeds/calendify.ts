import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/calendify.js'

const feeds = feedRows([
  {
    key: 'calendar',
    main: '{scheme}://calendify.com/@{username}/{calendar}/atom',
    format: 'atom',
  },
  {
    key: 'calendar',
    main: '{scheme}://calendify.com/@{username}/{calendar}/rss',
    format: 'rss',
  },
])

// The server reads a user and a calendar in any letter case.
export const calendify = defineFeedUrls('calendify', feeds, {
  hosts,
  lenient: { valueCase: ['username', 'calendar'], trailingSlash: true },
})
