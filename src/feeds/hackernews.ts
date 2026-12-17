import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

const feeds = feedRows([
  { key: 'front', main: 'https://news.ycombinator.com/rss' },
  { key: 'show', main: 'https://news.ycombinator.com/showrss' },
  // The front page ranking at 300 stories, against 30 in `/rss`.
  { key: 'front-full', main: 'https://news.ycombinator.com/bigrss' },
])

export const hackernews = defineFeedUrls('hackernews', feeds)
