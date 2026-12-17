import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

// The legacy buttondown.email host redirects each feed to the same path on buttondown.com.
const feeds = feedRows([
  {
    key: 'newsletter',
    main: 'https://buttondown.com/{username}/rss',
    aliases: ['https://buttondown.email/{username}/rss'],
  },
])

export const buttondown = defineFeedUrls('buttondown', feeds)
