import { checks } from '../pages/dailymotion.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

// `/rss/trending` reads before `/rss/{username}`, so a user named trending gets that feed.
const feeds = feedRows([
  { key: 'trending', main: 'https://www.dailymotion.com/rss/trending' },
  { key: 'playlist', main: 'https://www.dailymotion.com/rss/playlist/{id}' },
  // Removal candidate: a feed of the reader's own search.
  { key: 'search', main: 'https://www.dailymotion.com/rss/search/{query}' },
  { key: 'channel', main: 'https://www.dailymotion.com/rss/channel/{channel}' },
  {
    key: 'videos',
    main: 'https://www.dailymotion.com/rss/{username}',
    aliases: ['https://www.dailymotion.com/rss/user/{username}'],
  },
  // The legacy routes take a page number, and the first page serves the same videos as the feed
  // without one. A search there also names its sort and language.
  { key: 'videos', main: 'https://www.dailymotion.com/rss/user/{username}/{page}' },
  { key: 'playlist', main: 'https://www.dailymotion.com/rss/playlist/{id}/{page}' },
  // Removal candidate: a feed of the reader's own search.
  {
    key: 'search',
    main: 'https://www.dailymotion.com/rss/{sort}/lang/{language}/search/{query}/{page}',
  },
  // A group feed, which no page links since groups left the site.
  { key: 'group', main: 'https://www.dailymotion.com/rss/group/{id}/{page}' },
])

export const dailymotion = defineFeedUrls('dailymotion', feeds, {
  checks,
  lenient: { trailingSlash: true },
})
