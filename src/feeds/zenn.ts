import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

// A user's feed lists only the posts on their own page. With `all=1` it adds their posts in
// publications.
const feeds = feedRows([
  { key: 'topic', main: 'https://zenn.dev/topics/{topic}/feed' },
  { key: 'publication', main: 'https://zenn.dev/p/{publication}/feed' },
  { key: 'posts', main: 'https://zenn.dev/{username}/feed' },
  { key: 'all-posts', main: 'https://zenn.dev/{username}/feed?all=1' },
  { key: 'trending', main: 'https://zenn.dev/feed' },
])

export const zenn = defineFeedUrls('zenn', feeds)
