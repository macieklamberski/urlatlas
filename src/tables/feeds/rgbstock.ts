import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/rgbstock.js'

// The site of every country serves the same feed. A user with no photos is sent to a page.
const feeds = feedRows([
  {
    key: 'user',
    main: '{scheme}://www.rgbstock.com/rss/{user}',
    aliases: ['{scheme}://{host}/rss/{user}'],
  },
])

export const rgbstock = defineFeedUrls('rgbstock', feeds, {
  hosts,
  lenient: { trailingSlash: true, valueCase: ['user'] },
  isQueryKept: false,
})
