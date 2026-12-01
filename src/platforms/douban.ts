import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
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

const checks = { subjectId: digitsRegex }

const feeds = feedRows([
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
])

const pages = pageRows([
  { key: 'user', main: '{scheme}://{host}/people/{username}{/tail*}' },
  { key: 'subject', main: '{scheme}://{host}/subject/{subjectId}{/tail*}' },
  { key: 'home', main: '{scheme}://{host}' },
])

export const doubanFeeds = defineFeedUrls('douban', feeds, { checks })

export const doubanPages = definePageUrls(pages, { hosts, checks })

export const douban = definePlatform({
  hosts,
  feeds: doubanFeeds,
  pages: doubanPages,
})
