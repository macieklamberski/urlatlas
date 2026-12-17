import { checks } from '../pages/letterboxd.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

const feeds = feedRows([
  { key: 'journal', main: 'https://letterboxd.com/journal/rss/' },
  {
    key: 'diary',
    main: 'https://letterboxd.com/{username}/rss/',
    aliases: ['https://embed.letterboxd.com/{username}/rss/'],
  },
])

export const letterboxd = defineFeedUrls('letterboxd', feeds, { checks })
