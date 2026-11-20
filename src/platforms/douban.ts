import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = {
  exact: [
    'douban.com',
    'www.douban.com',
    'book.douban.com',
    'm.douban.com',
    'movie.douban.com',
    'music.douban.com',
  ],
}

const feeds = defineFeedUrls(
  'douban',
  [
    { key: 'interests', main: 'https://www.douban.com/feed/people/{username}/interests' },
    { key: 'reviews', main: 'https://www.douban.com/feed/people/{username}/reviews' },
    { key: 'notes', main: 'https://www.douban.com/feed/people/{username}/notes' },
    {
      key: 'subject-reviews',
      main: 'https://www.douban.com/feed/subject/{subjectId}/reviews',
      aliases: [
        // A subject page links the feed on its section's host, which answers 301 to www.douban.com.
        'https://book.douban.com/feed/subject/{subjectId}/reviews',
        'https://movie.douban.com/feed/subject/{subjectId}/reviews',
        'https://music.douban.com/feed/subject/{subjectId}/reviews',
      ],
    },
    { key: 'book-reviews', main: 'https://www.douban.com/feed/review/book' },
    { key: 'movie-reviews', main: 'https://www.douban.com/feed/review/movie' },
    { key: 'music-reviews', main: 'https://www.douban.com/feed/review/music' },
    { key: 'drama-reviews', main: 'https://www.douban.com/feed/review/drama' },
    { key: 'new-movie-reviews', main: 'https://www.douban.com/feed/review/movie_new' },
    { key: 'popular-reviews', main: 'https://www.douban.com/feed/review/best' },
  ],
  // A subject id is digits.
  {
    checks: { subjectId: digitsRegex },
  },
)

export const douban = {
  hosts,
  feeds,
} satisfies Platform
