import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// The legacy buttondown.email host redirects each feed to the same path on buttondown.com.
const feeds = feedRows([
  {
    key: 'newsletter',
    main: '{scheme}://buttondown.com/{username}/rss',
    aliases: ['{scheme}://buttondown.email/{username}/rss'],
  },
])

export const buttondown = defineFeedUrls('buttondown', feeds)
