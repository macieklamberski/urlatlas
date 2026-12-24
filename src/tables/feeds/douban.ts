import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks } from '../pages/douban.js'

const feeds = feedRows([
  { key: 'interests', main: '{scheme}://www.douban.com/feed/people/{username}/interests' },
  { key: 'reviews', main: '{scheme}://www.douban.com/feed/people/{username}/reviews' },
  { key: 'notes', main: '{scheme}://www.douban.com/feed/people/{username}/notes' },
  {
    key: 'subject-reviews',
    main: '{scheme}://www.douban.com/feed/subject/{subjectId}/reviews',
    aliases: [
      // A subject page links the feed on its section's host, which answers 301 to www.douban.com.
      '{scheme}://book.douban.com/feed/subject/{subjectId}/reviews',
      '{scheme}://movie.douban.com/feed/subject/{subjectId}/reviews',
      '{scheme}://music.douban.com/feed/subject/{subjectId}/reviews',
    ],
  },
  { key: 'book-reviews', main: '{scheme}://www.douban.com/feed/review/book' },
  { key: 'movie-reviews', main: '{scheme}://www.douban.com/feed/review/movie' },
  { key: 'music-reviews', main: '{scheme}://www.douban.com/feed/review/music' },
  { key: 'drama-reviews', main: '{scheme}://www.douban.com/feed/review/drama' },
  { key: 'new-movie-reviews', main: '{scheme}://www.douban.com/feed/review/movie_new' },
  { key: 'popular-reviews', main: '{scheme}://www.douban.com/feed/review/best' },
])

export const douban = defineFeedUrls('douban', feeds, { checks })
