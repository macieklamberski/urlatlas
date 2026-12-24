import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// A user's feed lists only the posts on their own page. With `all=1` it adds their posts in
// publications.
const feeds = feedRows([
  { key: 'topic', main: '{scheme}://zenn.dev/topics/{topic}/feed' },
  { key: 'publication', main: '{scheme}://zenn.dev/p/{publication}/feed' },
  { key: 'posts', main: '{scheme}://zenn.dev/{username}/feed' },
  { key: 'all-posts', main: '{scheme}://zenn.dev/{username}/feed?all=1' },
  { key: 'trending', main: '{scheme}://zenn.dev/feed' },
])

export const zenn = defineFeedUrls('zenn', feeds)
